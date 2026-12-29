const express = require('express');
const { newdatacreate, viewdata, detailsdata, updatedata, changestatusdata, destroydata } = require('../../controller/backend/defult.controller');

const route = express.Router();

module.exports = server => {

    route.post('/creat', newdatacreate)

    route.post('/view', viewdata)

    route.post('/details/:id', detailsdata)

    route.put('/update/:id', updatedata)

    route.put('/changestatus', changestatusdata)

    route.delete('/delete', destroydata)


    server.use('/api/admin/default', route);
} 