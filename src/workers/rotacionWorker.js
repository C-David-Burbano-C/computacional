onmessage = function (e) {
    const objetos = e.data.objetos

    const resultados = objetos.map(obj => {
        let rotationDelta = 0
        for (let i = 0; i < 1000000; i++) {
            rotationDelta += Math.sin(i + obj.id)
        }
        return {
            id: obj.id,
            rotationY: obj.rotation + 0.01 + rotationDelta * 0
        }
    })

    postMessage({ resultados })
}
