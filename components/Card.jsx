import Image from "next/image";

function Card({ imgUrl, title, description }, children) {
    const className = {
        card: 'card flex flex-row rounded-2xl shadow-md overflow-hidden bg-white w-1/2 mt-3',
        img: 'relative w-64 h-64 shrink-0',
        cardBody: 'card-body flex flex-col justify-between flex-1 p-6 text-left',
        title: 'text-xl font-bold mb-2 text-black text-left',
        description: 'text-gray-600 text-left',
        cardButton: 'card-button flex justify-end',
        button: 'bg-indigo-600 hover:bg-indigo-700 text-white font-semibold px-6 py-2 rounded-lg shadow'
    }

    return (
        <div className={className.card}>
            <div className={className.img}>
                <Image src={imgUrl} alt={title} fill className="object-cover" />
            </div>
            <div className={className.cardBody}>
                <div>
                    <h3 className={className.title}>{title}</h3>
                    <p className={className.description}>{description}</p>
                </div>
                <div className={className.cardButton}>
                    <a href="/products" className={className.button}>
                        zzz
                    </a>
                </div>
            </div>
        </div>
    );
}
export default Card