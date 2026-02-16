input.onLogoEvent(TouchButtonEvent.Pressed, function () {
    if (letra == 0) {
    	
    } else {
        letra += -1
    }
})
input.onButtonPressed(Button.A, function () {
    if (letra >= 26) {
        letra = 0
    } else {
        letra += 1
    }
})
input.onButtonPressed(Button.AB, function () {
    letra = 0
})
input.onButtonPressed(Button.B, function () {
    if (letra == 0) {
        letrastring = " "
    } else {
        letrastring = letras[letra]
    }
    frase = "" + frase + letrastring
    letra = 0
    kitronik_VIEW128x64.show(frase)
    kitronik_VIEW128x64.refresh()
})
let frase = ""
let letrastring = ""
let letra = 0
let letras: string[] = []
kitronik_VIEW128x64.controlDisplayOnOff(kitronik_VIEW128x64.onOff(true))
kitronik_VIEW128x64.setFontSize(kitronik_VIEW128x64.FontSelection.Big)
letras = [
"-",
"A",
"B",
"C",
"D",
"E",
"F",
"G",
"H",
"I",
"J",
"K",
"L",
"M",
"N",
"O",
"P",
"Q",
"R",
"S",
"T",
"U",
"V",
"W",
"X",
"Y",
"Z"
]
basic.forever(function () {
    basic.showString("" + (letras[letra]))
})
