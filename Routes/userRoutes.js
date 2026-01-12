import express from "express";
import Profile from "../Model/userSchema.js";

const router = express.Router();

/* =========================
   CREATE (POST)
========================= */
router.post("/", async (req, res) => {
  try {
    const profile = await Profile.create(req.body);
    res.status(201).json(profile);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

router.get('/',async (req,res)=>{
    try{
        const profile = await Profile.find();
        res.status(200).json(profile);
    }catch{
        res.status(400).json({message: error.message})
    }
})

router.get("/:id", async (req, res) => {
  try {
    const profile = await Profile.findById(req.params.id);

    if (!profile) {
      return res.status(404).json({ message: "Profile not found" });
    }

    res.status(200).json(profile);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

router.delete("/:id", async (req, res) => {
  try {
    const deleteprofile = await Profile.findByIdAndDelete(req.params.id);
    
    if (!deleteprofile) {
      return res.status(404).json({ message: "Profile not found" });
    }

    res.status(200).json({message: "Profile deleted"});
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

router.put("/:id", async (req, res) => {
  try {
    let{name,age,image} = req.body
    const editprofile = await Profile.findByIdAndUpdate(
      req.params.id,
      {name,age,image},
      {new:true}
    );
      if (req.body.role) {
      return res.status(404).json({ message: "role cannot be edited" });
    }


    if (!editprofile) {
      return res.status(404).json({ message: "Profile not found" });
    }

    res.status(200).json({message: "Profile edited"});
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});
export default router;
