let 難度 = 1
basic.showLeds(`
    # # # # #
    # # # # #
    # # # # #
    # # # # #
    # # # # #
    `)
basic.pause(1000)
basic.showNumber(1)
basic.forever(function () {
    if (input.buttonIsPressed(Button.AB)) {
        basic.showNumber(3)
        basic.pause(1000)
        basic.showNumber(2)
        basic.pause(1000)
        basic.showNumber(1)
        basic.pause(1000)
        basic.showString("Ready-Go")
    }
    if (難度 == 5 && input.buttonIsPressed(Button.B)) {
        難度 += 0
    } else {
        if (input.buttonIsPressed(Button.B)) {
            難度 += 1
            basic.showNumber(難度 + 0)
        }
    }
    if (難度 == 1 && input.buttonIsPressed(Button.A)) {
        難度 += 0
    } else {
        if (input.buttonIsPressed(Button.A)) {
            難度 += -1
            basic.showNumber(難度 - 0)
        }
    }
})
