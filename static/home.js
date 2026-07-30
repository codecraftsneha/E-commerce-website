const Image=[{
    image:"/static/image/WhatsApp Image 2026-07-26 at 6.25.19 PM.jpeg",
    subtitle:"New Arrival",
    title:"Elevate Your",
    secondTitle:"Lifestyle",
    description:"Discover the latest trends in fashion, electronics<br> & more. Shop now and stay ahead.",
    button:"Shop Now ➤",

    subcolor:"#0b0b0b",
    secondTitleColor:"#0b0b0b",
    buttonColor:"#0b0b0b"

},{
    image:"/static/image/ChatGPT Image Jul 30, 2026, 02_35_05 PM.png",
    subtitle:"Summer Vibe",
    title:"Elevate Your",
    secondTitle:"Every Moment",
    description:"Explore the latest collection that<br>defines style ,comfort & elegance.",
    button:"Shop Now ➤",

    subcolor:"#d84b74",
    secondTitleColor:"#d84b74",
    buttonColor:"#d84b74"
},{
    image:"/static/image/ChatGPT Image Jul 30, 2026, 02_35_02 PM.png",
    subtitle:"Summer Collection",
    title:"Elegance",
    secondTitle:" Redefined",
    description:"Discover the timeless fashion pieces<br> that blend comfort with style.",
    button:"Shop Now ➤",

    subcolor:"#cb9372",
    secondTitleColor:"#cb9372",
    buttonColor:"#cb9372"
},{
    image:"/static/image/ChatGPT Image Jul 30, 2026, 02_06_00 PM.png",
    subtitle:"New Arrival",
    title:"Chic Styles",
    secondTitle:"for Every You",
    description:"Explore the latest collection of trendy<br> dresses for every occasion.",
    button:"Shop Now ➤",

    subcolor:"#cd6473",
    secondTitleColor:"#cd6473",
    buttonColor:"#cd6473"
},{
    image:"/static/image/ChatGPT Image Jul 30, 2026, 02_05_50 PM.png",
    subtitle:"Treading Collection",
    title:"New Season",
    secondTitle:" New You",
    description:"Explore handpicked collection for <br> every occasion. Style that speakes for you.",
    button:"Shop Now ➤",

    subcolor:"#ae77cb",
    secondTitleColor:"#ae77cb",
    buttonColor:"#ae77cb"
}
    
];
let current=0;
const SliderImage=document.querySelector(".slider-image");
const Subtitle=document.querySelector(".new_arr");
const Title=document.querySelector(".elevate");
const SecondTitle=document.querySelector(".next_heading");
const Discription=document.querySelector(".para");
const button=document.querySelector(".ahref");

function ShowImage(index){
    SliderImage.setAttribute("src",Image[index]["image"]);
    Subtitle.innerHTML=Image[index]["subtitle"];
    Title.innerHTML=Image[index]["title"];
    SecondTitle.innerHTML=Image[index]['secondTitle'];
    Discription.innerHTML=Image[index]["description"];
    button.innerHTML=Image[index]["button"]

    Subtitle.style.color=Image[index]['subcolor'];
    SecondTitle.style.color=Image[index]['secondTitleColor'];
    button.style.backgroundColor=Image[index]['buttonColor']
    
}

document.querySelector(".left_arrow").addEventListener("click",()=>{
    current--;
    if(current < 0){
        current=Image.length -1 ;
    }
    ShowImage(current);
});
document.querySelector(".right_arrow").addEventListener("click",()=>{
    current++;
    if(current >= Image.length){
        current=0;
    }
    ShowImage(current);
});
