import Spinner from "../_components/Spinner";


function loading() {
    return (
        <>
            <Spinner />
            <p className="text-center font-medium">Cabins loading...</p>
        </>
    )
}

export default loading;