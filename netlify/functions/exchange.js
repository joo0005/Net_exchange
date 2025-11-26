exports.handler = async (event,context)=>{
    const apiKey = '21f8c2f9ebf8a0abb55bc6a0';
    const {from} = event.queryStringParameters;

    const url = `https://v6.exchangerate-api.com/v6/${apiKey}/latest/${from}`;

    try {
        const res = await fetch(url);
        const data = await res.json();
        return{
            statusCode :200,
            body:JSON.stringify(data),
        };
    }catch(error){
        return{
            statusCode:500,
            body:JSON.stringify({error:error.message}),
        };
    }
}