function convert(color) {
    const red = parseInt(color.split('').slice(1, 3).join(''), 16);
    const green = parseInt(color.split('').slice(3, 5).join(''), 16);
    const blue = parseInt(color.split('').slice(5).join(''), 16);

    const rgb = `rgb  (${red}, ${green}, ${blue})`
    return rgb
}

export default convert