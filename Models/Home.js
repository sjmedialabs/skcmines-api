const mongoose=require('mongoose');
const HomePageSchema=new mongoose.Schema({
  bannerSection: [
    {
      title: String,
      subTitle: String,
      banner: String, // image/video URL
      enabled: { type: Boolean, default: true } // ✅ control visibility
    }
  ],
    sectionOne:{
        title:String,
        discription:String
    },
    sectionTwo:{
        title:String,
        discription:String,
        linkText:String,
        backGroundImageUrl:String
    },
    sectionThree:{
        title:String,
        discription:String,
        linkText:String,
        backGroundImageUrl:String
    },
    sectionFour:{
        title:String,
        discription:String,
        linkText:String,
        backGroundImageUrl:String
    },
    sectionFive:{
        title:String,
        discription:String,
        linkText:String,
        backGroundImageUrl:String
    },
    certificationsSection: {
        bannerTitle: String,
        bannerSubTitle: String,
        bannerBackgroundImage: String,
        title: String,
        subTitle: String,
        certificates: [
            {
                title: String,
                subTitle: String,
                image: String
            }
        ]
    }
})
module.exports=new mongoose.model("HomePage",HomePageSchema);