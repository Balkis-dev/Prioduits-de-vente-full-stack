const Thing = require('../models/Thing');
const fs = require('fs');

// exports.createThing = (req, res, next) => {
//    const thingObject = JSON.parse(req.body.thing);
//    delete thingObject._id;
//    delete thingObject._userId;

//    const thing = new Thing({
//        ...thingObject,
//        userId: req.auth.userId,
//        imageUrl: `${req.protocol}://${req.get('host')}/images/${req.file.filename}`
//    });
   
 
//    thing.save()
//    .then(() => { res.status(201).json({message: 'Objet enregistré !'})})
//    .catch(error => { res.status(400).json( { error })})
// };



exports.createNewThing = (req, res) => {
    // التعامل مع البيانات المرسلة كـ string JSON (عند استخدام multipart/form-data)
    const thingObject = req.body.thing ? JSON.parse(req.body.thing) : req.body;

    // إزالة أي حقول لا نريد تخزينها
    delete thingObject._id;
    delete thingObject._userId;

    // إنشاء الكائن Thing مع صورة مرفوعة
    const thing = new Thing({
        ...thingObject,
        userId: req.auth.userId,
        imageUrl: req.file 
            ? `${req.protocol}://${req.get('host')}/images/${req.file.filename}`
            : thingObject.imageUrl  // إذا لم يكن هناك صورة جديدة، يمكن استخدام رابط موجود
    });

    // حفظ الكائن في MongoDB
    thing.save()
        .then(() => res.status(201).json({ message: 'Objet créé avec image !' , thing}))
        .catch(error => res.status(400).json({ error }));
};




// get one
exports.getOneThing = (req, res, next) => {
  Thing.findOne({ _id: req.params.id })
    .then(thing => res.status(200).json(thing))
    .catch(error => res.status(404).json({ error }));
}

//modifyThing
// exports.modifiéThing = (req, res, next) => {
//   Thing.updateOne({ _id: req.params.id }, { ...req.body, _id: req.params.id })
//     .then(() => res.status(200).json({ message: 'Objet modifié !'}))
//     .catch(error => res.status(400).json({ error }));
// }

exports.modifiéThing = (req, res, next) => {
   const thingObject = req.file ? {
       ...JSON.parse(req.body.thing),
       imageUrl: `${req.protocol}://${req.get('host')}/images/${req.file.filename}`
   } : { ...req.body };
 
   delete thingObject._userId;
   Thing.findOne({_id: req.params.id})
       .then((thing) => {
           if (thing.userId != req.auth.userId) {
               res.status(401).json({ message : 'Not authorized'});
           } else {
               Thing.updateOne({ _id: req.params.id}, { ...thingObject, _id: req.params.id})
               .then(() => res.status(200).json({message : 'Objet modifié!'}))
               .catch(error => res.status(401).json({ error }));
           }
       })
       .catch((error) => {
           res.status(400).json({ error });
       });
};
// Deleting
// exports.deleteThing =  (req, res, next) => {
//   Thing.deleteOne({ _id: req.params.id })
//     .then(() => res.status(200).json({ message: 'Objet supprimé !'}))
//     .catch(error => res.status(400).json({ error }));
// }

exports.deleteThing = (req, res, next) => {
   Thing.findOne({ _id: req.params.id})
       .then(thing => {
           if (thing.userId != req.auth.userId) {
               res.status(401).json({message: 'Not authorized'});
           } else {
               const filename = thing.imageUrl.split('/images/')[1];
               fs.unlink(`images/${filename}`, () => {
                   Thing.deleteOne({_id: req.params.id})
                       .then(() => { res.status(200).json({message: 'Objet supprimé !'})})
                       .catch(error => res.status(401).json({ error }));
               });
           }
       })
       .catch( error => {
           res.status(500).json({ error });
       });
};

exports.getAllThing =  (req, res) => {
  Thing.find()
    .then(things => res.status(200).json(things))
    .catch(error => res.status(400).json({message:'there is no things', error }));
}

exports.createThing = (req, res, next) => {
   const thingObject = JSON.parse(req.body.thing);
   delete thingObject._id;
   delete thingObject._userId;
   const thing = new Thing({
       ...thingObject,
       userId: req.auth.userId,
       imageUrl: `${req.protocol}://${req.get('host')}/images/${req.file.filename}`
   });
 
   thing.save()
   .then(() => { res.status(201).json({message: 'Objet enregistré !'})})
   .catch(error => { res.status(400).json( { error })})
};


