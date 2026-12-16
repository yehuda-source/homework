

export default function Exchange({amount, fullFirst, fullLast, total}) {

  if(result){
  return (
    <div>
      <p> The exchange is </p><h1>{amount} {fullFirst} is {formatTotal(total)} {fullLast}</h1>
    </div>
  )
}
}
  function formatTotal(total){
    return (Math.round(total * 100)) / 100;
    
  }
