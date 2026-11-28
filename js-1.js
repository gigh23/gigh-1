let l_c = ""
document.getElementById(
    "d"
).addEventListener(
    "click",
    () => {
        let l_a = [
            "green", "yellow", "red"
        ]
        let l_b = [
            "a", "b", "c"
        ].map(
            (
                id
            ) => ( 
                {
                    id: id,
                    value: Number(
                        document.getElementById(
                            id
                        ).value
                    )
                }
            )
        )
        l_b.sort(
            (
                a, b
            ) => (
                b.value - a.value
            )
        )
        l_b.forEach(
            (
                value, index
            ) => {
                document.getElementById(
                    value.id
                ).style.backgroundColor = l_a[
                    index
                ]
                
                l_c += (
                    index
                ) + 1 + "." +  value.id + ":" + value.value + "<br>"
            }
        )
        document.getElementById(
            "e"
        ).innerHTML = l_c
    }
)
document.getElementById(
    "i"
).addEventListener(
    "click",
    () => {
        let l_d = Number(
            document.getElementById(
                "f"
            ).value
        )
        let l_e = Number(
            document.getElementById(
                "h"
            ).value
        )
        document.getElementById(
            "j"
        ).innerText = l_d + l_e
    }
)
document.getElementById(
    "n"
).addEventListener(
    "click",
    () => {
        let l_f = Number(
            document.getElementById(
                "k"
            ).value
        )
        let l_g = Number(
            document.getElementById(
                "m"
            ).value
        )
        document.getElementById(
            "o"
        ).innerText = l_f - l_g
    }
)