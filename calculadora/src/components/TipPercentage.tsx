import type { Dispatch, SetStateAction } from "react"

const tipOptions = [
    {
        id: 'tip-10',
        value: .10,
        label: '10%'
    },
    {
        id: 'tip-20',
        value: .20,
        label: '20%'
    },
    {
        id: 'tip-50',
        value: .50,
        label: '50%'
    },
]

type TipPercentageProps = {
    setTip: Dispatch<SetStateAction<number>>,
    tip: number
}
export default function TipPercentage({ setTip, tip }: TipPercentageProps) {
    return (
        <div>
            <h3 clafssName="font-black text-2xl mb-4">Propina:</h3>
            <form>
                {tipOptions.map(tipOpion => (

                    <div key={tipOpion.id} className="flex gap-2">
                        <label htmlFor={tipOpion.id}> {tipOpion.label}</label>
                        <input
                            id={tipOpion.id}
                            type="radio"
                            name="tip"
                            value={tipOpion.value}
                            onChange={e => setTip(+e.target.value)}
                            checked={tip === tipOpion.value}
                        />

                    </div>

                ))}
            </form>
        </div>
    )
}
