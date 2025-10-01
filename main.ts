/* Copyright (c) 2025 MTHS All rights reserved
 *
 * Created by: Caleb Campbell
 * Created on: Sep 2025
 * This program makes the Microbit's display increase when the "A" button is pressed
*/
let numberofCookies: number = 0

basic.clearScreen()
basic.showIcon(IconNames.Happy)

// shows number of cookies
input.onButtonPressed(Button.A, function () {
    numberofCookies = (numberofCookies + 1)
    basic.clearScreen()
    basic.showString('' + (numberofCookies).toString())
})