const onSubmitHandler=(e)=>{
    e.preventDefault()
    console.log("form sbmitted")
    const product=e.target.productName.value
    const obj={
        productName:product
    }
    axios.post(`http://localhost:3000`+"/api/products",obj).then((result)=>{
           console.log("returned value: ",result.data.value)
    })
}