import { formattingSettings } from "powerbi-visuals-utils-formattingmodel";

class AppearanceCardSettings extends formattingSettings.SimpleCard {
    background = new formattingSettings.ColorPicker({
        name: "background",
        displayName: "Fundo",
        value: { value: "#FFFFFF" }
    });

    textColor = new formattingSettings.ColorPicker({
        name: "textColor",
        displayName: "Texto",
        value: { value: "#202124" }
    });

    borderColor = new formattingSettings.ColorPicker({
        name: "borderColor",
        displayName: "Borda",
        value: { value: "#D1D5DB" }
    });

    fontFamily = new formattingSettings.FontPicker({
        name: "fontFamily",
        displayName: "Fonte",
        value: "Segoe UI"
    });

    fontSize = new formattingSettings.NumUpDown({
        name: "fontSize",
        displayName: "Tamanho da fonte (px)",
        value: 14
    });

    borderRadius = new formattingSettings.NumUpDown({
        name: "borderRadius",
        displayName: "Raio da borda (px)",
        value: 8
    });

    borderWidth = new formattingSettings.NumUpDown({
        name: "borderWidth",
        displayName: "Espessura da borda (px)",
        value: 1
    });

    controlHeight = new formattingSettings.NumUpDown({
        name: "controlHeight",
        displayName: "Altura do controle (px)",
        value: 40
    });

    name = "appearance";
    displayName = "Aparência";
    slices = [
        this.background,
        this.textColor,
        this.borderColor,
        this.fontFamily,
        this.fontSize,
        this.borderRadius,
        this.borderWidth,
        this.controlHeight
    ];
}

export class VisualSettings extends formattingSettings.Model {
    appearance = new AppearanceCardSettings();
    cards = [this.appearance];
}
