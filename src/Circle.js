import GameObject from './GameObject.js'

export default class Circle extends GameObject {
    constructor(x, y, radius, color) {
        super(x, y, radius * 2, radius * 2) // Använd diameter för bredd och höjd
        this.radius = radius
        this.color = color
    }

    draw(ctx) {
        ctx.fillStyle = this.color
        ctx.beginPath()
        ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2)
        ctx.fill()
    }
}