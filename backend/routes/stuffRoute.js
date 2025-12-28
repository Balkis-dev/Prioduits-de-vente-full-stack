const express = require('express');
const router = express.Router();
const stuffCtrl = require('../controllers/stuffCtrl')
const auth = require('../middleware/auth');
const multer = require('../middleware/multer-config');

// create new thing

router.post('/',auth,multer, stuffCtrl.createNewThing);

//get one thing
router.get('/:id' ,auth,stuffCtrl.getOneThing);

//update one thing
router.put('/:id',auth,multer, stuffCtrl.modifiéThing);

//delete one thing
router.delete('/:id',auth,stuffCtrl.deleteThing);
//get all things
router.get('/',auth, stuffCtrl.getAllThing);

module.exports = router;