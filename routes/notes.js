const express = require('express');
const Notes = require('../model/Notes')
//const { body, validationResult } = require('express-validator');
const { responseObjectV1 } = require('../utils/responseObj');
const fetchUser = require('../middleware/fetchUser');

const router = express.Router();

router.get('/fetchAllNotes', fetchUser, async (req, res) => {
    try {
        const notes = await Notes.find({ user: req.user.id });
        res.send(
            responseObjectV1({
                type: 'ok',
                message: "All notes",
                data: notes,
            })
        );
    } catch (error) {
        console.error('Error fetching all notes:', error);
        res.status(500).json({ message: 'Error fetching all notes', error: error.message });
    }
})

router.post('/addNote', fetchUser, async (req, res) => {
    try {
        const { title, description, tag } = req.body;
        //console.log("req.user.id ",req.user)
        const notes = new Notes({
            title, description, tag, user: req.user.id
        });

        const notesData = await notes.save();
        res.send(
            responseObjectV1({
                type: 'ok',
                message: "Notes Saved",
                data: notesData,
            })
        );

    } catch (error) {
        console.error('Error saving notes:', error);
        res.status(500).json({ message: 'Error saving notes', error: error.message });
    }
})



router.put('/updateNote/:id', fetchUser, async (req, res) => {
    try {
        const { title, description, tag } = req.body;
        //console.log("req.user.id ",req.user)
        const newNote = { title, description, tag };
       
        const note = await Notes.findById(req.params.id);
        console.log("note ",note);

        if (!note) {
           return res.status(4001).json({ message: 'Note not found' });
        }
        console.log("note.user.toString() ",note.user.toString())
        if (note.user.toString() !== req.user.id) {
           return res.status(401).json({ message: 'Update not allowerd' });
        }

        let updatednote = await Notes.findByIdAndUpdate(req.params.id,{$set:newNote},{new:true})

        res.send(
            responseObjectV1({
                type: 'ok',
                message: "Notes updated successfully",
                data: updatednote,
            })
        );

    } catch (error) {
        console.error('Error updating note:', error);
        res.status(500).json({ message: 'Error updating note', error: error.message });
    }
})

router.delete('/deleteNote/:id', fetchUser, async (req, res) => {
    try {
        const note = await Notes.findById(req.params.id);
        if (!note) {
           return res.status(4001).json({ message: 'Note not found' });
        }
        if (note.user.toString() !== req.user.id) {
           return res.status(401).json({ message: 'Delete not allowerd' });
        }

        let deleteNote = await Notes.findByIdAndDelete(req.params.id);

        res.send(
            responseObjectV1({
                type: 'ok',
                message: "Notes deleted successfully",
                data: ''
            })
        );

    } catch (error) {
        console.error('Error deleting note:', error);
        res.status(500).json({ message: 'Error deleting note', error: error.message });
    }
})

module.exports = router;