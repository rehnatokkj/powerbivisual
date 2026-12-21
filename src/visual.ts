import powerbi from "powerbi-visuals-api";
import { BasicFilter, IFilterColumnTarget } from "powerbi-models";
import { FormattingSettingsService } from "powerbi-visuals-utils-formattingmodel";
import { VisualSettings } from "./visualSettings";

import IVisual = powerbi.extensibility.visual.IVisual;
import IVisualHost = powerbi.extensibility.visual.IVisualHost;
import VisualConstructorOptions = powerbi.extensibility.visual.VisualConstructorOptions;
import VisualUpdateOptions = powerbi.extensibility.visual.VisualUpdateOptions;
import DataView = powerbi.DataView;

const GROUPS = [
    "SOC Acessos detectados",
    "SOC Nível de Autorização",
    "Grupo de Usuários PROTHEUS",
    "Usuários com Módulos PROTHEUS",
    "Grupo de Usuários do AD/AAD - Fonte SSA Direitos",
    "GASCv2 Grupos de Segurança",
    "SDC Acessos detectados",
    "Estágiarios",
    "permissões Estágiarios"
];

export class Visual implements IVisual {
    private readonly host: IVisualHost;
    private readonly formattingSettingsService: FormattingSettingsService;
    private readonly root: HTMLDivElement;
    private readonly select: HTMLSelectElement;
    private settings: VisualSettings;
    private target?: IFilterColumnTarget;
    private selectedGroup = "";

    constructor(options?: VisualConstructorOptions) {
        if (!options) {
            throw new Error("Power BI did not provide visual constructor options.");
        }

        this.host = options.host;
        this.formattingSettingsService = new FormattingSettingsService();
        this.settings = new VisualSettings();

        this.root = document.createElement("div");
        this.root.className = "group-filter";
        this.select = document.createElement("select");
        this.select.className = "group-filter__select";
        this.select.setAttribute("aria-label", "Selecionar grupo");
        this.select.add(new Option("Selecione um grupo", ""));

        GROUPS.forEach((group) => this.select.add(new Option(group, group)));
        this.select.addEventListener("change", () => this.applySelection());
        this.root.appendChild(this.select);
        options.element.appendChild(this.root);
    }

    public update(options: VisualUpdateOptions): void {
        const dataView: DataView | undefined = options.dataViews && options.dataViews[0];
        this.settings = this.formattingSettingsService.populateFormattingSettingsModel(
            VisualSettings,
            dataView
        );

        const category = dataView
            && dataView.categorical
            && dataView.categorical.categories
            && dataView.categorical.categories[0];

        if (category && category.source && category.source.queryName) {
            const queryName = category.source.queryName;
            const separatorIndex = queryName.indexOf(".");
            if (separatorIndex > 0 && separatorIndex < queryName.length - 1) {
                this.target = {
                    table: queryName.substring(0, separatorIndex),
                    column: category.source.displayName
                };
                this.select.disabled = false;
                this.root.removeAttribute("title");
            } else {
                this.target = undefined;
                this.select.disabled = true;
                this.root.title = "Não foi possível identificar a coluna de grupo.";
            }
        } else {
            this.target = undefined;
            this.select.disabled = true;
            this.root.title = "Adicione uma coluna ao campo Coluna de grupo.";
        }

        if (GROUPS.indexOf(this.selectedGroup) < 0) {
            this.selectedGroup = "";
        }
        this.select.value = this.selectedGroup;
        this.applyAppearance();
    }

    public getFormattingModel(): powerbi.visuals.FormattingModel {
        return this.formattingSettingsService.buildFormattingModel(this.settings);
    }

    private applySelection(): void {
        this.selectedGroup = this.select.value;

        if (!this.target) {
            return;
        }

        if (!this.selectedGroup) {
            const emptyFilter = new BasicFilter(this.target, "In", []);
            this.host.applyJsonFilter(
                emptyFilter,
                "general",
                "filter",
                powerbi.FilterAction.remove
            );
            return;
        }

        const filter = new BasicFilter(this.target, "In", [this.selectedGroup]);
        this.host.applyJsonFilter(filter, "general", "filter", powerbi.FilterAction.merge);
    }

    private applyAppearance(): void {
        const appearance = this.settings.appearance;
        this.root.style.setProperty("--group-background", appearance.background.value.value);
        this.root.style.setProperty("--group-text", appearance.textColor.value.value);
        this.root.style.setProperty("--group-border", appearance.borderColor.value.value);
        this.root.style.setProperty("--group-font", appearance.fontFamily.value);
        this.root.style.setProperty("--group-font-size", `${appearance.fontSize.value}px`);
        this.root.style.setProperty("--group-radius", `${appearance.borderRadius.value}px`);
        this.root.style.setProperty("--group-border-width", `${appearance.borderWidth.value}px`);
        this.root.style.setProperty("--group-height", `${appearance.controlHeight.value}px`);
    }
}
