function isValidHEX(value){
    const hexRegex = /^#([0-9A-Fa-f]{6}){1,2}$/;
    return hexRegex.test(value);
}

export default isValidHEX;