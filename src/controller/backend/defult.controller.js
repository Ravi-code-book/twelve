
const defaultmodel = require('../../modal/defult');


exports.newdatacreate = async (request , response) => {

const datasave = request.body;

defaultmodel(datasave).save()
.then((result) =>{
    const data = {
        _status : true,
        _message : "Data Saved Successfully",
        _data : result
    }
    response.send(data);

})
.catch( (error) =>{

    const errormassage = {};

    for(var e in error.errors){ 
        errormassage[e]= error.errors[e].message;        
    }

    const data = {
        _status : false,
        _message : "Data Not Saved",
        _data : null,
        _error : errormassage
    }
    response.send(data);    

})

}

exports.viewdata = async (request, response) => {

    const condition = {
        deletedAt : null,   //  jo delete ho gya record unko view me nhi show hoge
        status : true   // in case of website  or admin case me dono hi show hone chaye true and false
    }

    defaultmodel.find(condition)
    .then((result)=>{
        if(result.length > 0 ){

                var data ={
                    _status : true,
                    _message : 'record fetched.',
                    _data: result
                }
                response.send(data)
        }else{

             var data ={
                    _status : false,
                    _message : 'No record found.',
                    _data: []
                }
                response.send(data)

        }
    })
    .catch((error)=>{

         var data ={
                    _status : false,
                    _message : 'no data fetched.',
                    _data: [],
                    _error : error
                }
                response.send(data)

    })
}
exports.detailsdata = async (request, response) => {

     defaultmodel.findOne({_id : request.params.id})
    .then((result)=>{
        if(result){

                var data ={
                    _status : true,
                    _message : 'record fetched.',
                    _data: result
                }
                response.send(data)
        }else{

             var data ={
                    _status : false,
                    _message : 'No record found.',
                    _data: null
                }
                response.send(data)

        }
    })
    .catch((error)=>{
         var data ={
                    _status : false,
                    _message : 'no data fetched.',
                    _data: null,
                    _error : error
                }
                response.send(data)

    })

}
exports.updatedata = async (request, response) => {

        const datasave = request.body;
        datasave.updatedAt = new Date();

 defaultmodel.updateOne({ _id : request.params.id},{ $set: datasave})
    .then((result) =>{
        const data = {
            _status : true,
            _message : "Data update Successfully",
            _data : result
        }
        response.send(data);

    })
    .catch( (error) =>{

        const data = {
            _status : false,
            _message : "Data Not updated",
            _data : null,
            _error : error,
        }
        response.send(data);    

    })

}

exports.changestatusdata = async (request, response) => {

    defaultmodel.updateMany(
        { _id: { $in: request.body.ids } },
        [
            {
                $set: {
                    status: { $not: "$status" },
                    updatedAt: new Date()
                }
            }
        ], {
            updatePipeline : true
        }
    )
        .then((result) => {
    const data = {
      _status: true,
      _message: "Change status Successfully",
      _data: result,
    };
    response.send(data);
  })
  .catch((error) => {
    const data = {
      _status: false,
      _message: "No status updated",
      _data: null,
      _error: error,
    };
    response.send(data);
  });

}

exports.destroydata = async (request, response) => {  

    defaultmodel.updateMany(
        { _id: { $in: request.body.ids } },
            {
                $set: {
                    deletedAt: new Date()
                }
            }
        
    )
        .then((result) => {
    const data = {
      _status: true,
      _message: "Delete Successfully",
      _data: result,
    };
    response.send(data);
  })
  .catch((error) => {
    const data = {
      _status: false,
      _message: "data Not deleted",
      _data: null,
      _error: error,
    };
    response.send(data);
  });


}

