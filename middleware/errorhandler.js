const Errorhandler=(err,req,res,next)=>{
  const statusc=res.statusCode?res.statusCode:500
 const message=err.message||"خطا از میانفازار"

 res.status(statusc).json({message:message})


}
export default Errorhandler;