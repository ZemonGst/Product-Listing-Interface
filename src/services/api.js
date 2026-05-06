export async function fetchProducts(){
   try {
    const res = await fetch(
        "https://api.freeapi.app/api/v1/public/randomproducts"
    )
    if (!res.ok) {
        throw new Error("Failed to fetch products")   
    }
    const data = await res.json()

    const extrecteddata = data.data.data;

    return extrecteddata;
   } catch (error) {
     console.error("Error fetching products:",error);
     
   }
}