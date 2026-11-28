document.getElementById(
    "d"
).addEventListener(
    "click",
    () => {
        let l_c = ""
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
    "q"
).addEventListener(
    "click",
    () => {
        let l_f = Number(
            document.getElementById(
                "p"
            ).value
        ) % 2
        if (l_f == 1) {
            document.getElementById(
                "r"
            ).innerText = "홀수입니다."
            document.getElementById(
                "p"
            ).style.backgroundColor = "blue"
        } else {
            document.getElementById(
                "r"
            ).innerText = "짝수입니다."
            document.getElementById(
                "p"
            ).style.backgroundColor = "red"
        }
    }
)