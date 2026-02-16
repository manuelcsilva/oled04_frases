def on_logo_pressed():
    global letra
    if letra == 0:
        pass
    else:
        letra += -1
input.on_logo_event(TouchButtonEvent.PRESSED, on_logo_pressed)

def on_button_pressed_a():
    global letra
    if letra >= 26:
        letra = 0
    else:
        letra += 1
input.on_button_pressed(Button.A, on_button_pressed_a)

def on_button_pressed_ab():
    global letra
    letra = 0
input.on_button_pressed(Button.AB, on_button_pressed_ab)

def on_button_pressed_b():
    global letrastring, frase
    if letra == 0:
        letrastring = " "
    frase = "" + frase + letras[letra]
input.on_button_pressed(Button.B, on_button_pressed_b)

frase = ""
letrastring = ""
letra = 0
letras: List[str] = []
letras = ["-",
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
    "Z"]

def on_forever():
    basic.show_string("" + (letras[letra]))
basic.forever(on_forever)
