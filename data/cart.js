export const cart = [];


export function addToCart(productsId){
    let matchingItem;
        cart.forEach((cartItem)=> {
            if(productsId === cartItem.producstId){
                matchingItem = cartItem;
            }
        });
    if(matchingItem){
        matchingItem.quantity +=1;
    } else{
        cart.push({
        productName: productsId,
        quantity: 1
            });
        }


}
