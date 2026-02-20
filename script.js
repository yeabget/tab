const s1=document.getElementById("step-1");
const s2=document.getElementById("step-2");
const s3=document.getElementById("step-3");
const image = document.getElementById("image");
const title= document.getElementById("title");
const content=document.getElementById("content");
const step1=document.getElementById("step-1");
const step2=document.getElementById("step-2");
const step3=document.getElementById("step-3");
s1.addEventListener('click',function(){
    image.src="image/mon1.jfif";
    title.innerHTML="Step 1";
    content.innerHTML="step1 Lorem ipsum dolor sit amet consectetur adipisicing elit. Illum sint cumque quasi, amet impedit tempore necessitatibus iste. Ratione possimus perspiciatis sapiente, ex alias, ipsam sint beatae vel repellat aperiam corrupti porro et molestiae nobis itaque recusandae vitae atque! Reiciendis voluptatum molestiae autem consectetur corporis libero itaque quo mollitia quod! Corrupti doloribus veniam iusto soluta laborum saepe debitis reiciendis atque nihil eaque ducimus quo ullam ipsum, laboriosam velit vitae sint, eius molestiae unde, tempora hic ipsam? Cupiditate, beatae. Nostrum eos, id velit nisi libero exercitationem, et fugiat assumenda mollitia debitis deleniti, illum iusto. Officiis, ratione ex? Magni, impedit vel. Quam, eaque.";
step2.style.backgroundColor="rgb(132, 195, 247)";
step3.style.backgroundColor="rgb(132, 195, 247)";
step1.style.backgroundColor="rgba(233, 56, 138, 1)";
});
s2.addEventListener('click',function(){
    image.src="image/mon2.jfif";
    title.innerHTML="Step 2";
    content.innerHTML="step2 Lorem ipsum dolor sit amet consectetur adipisicing elit. Illum sint cumque quasi, amet impedit tempore necessitatibus iste. Ratione possimus perspiciatis sapiente, ex alias, ipsam sint beatae vel repellat aperiam corrupti porro et molestiae nobis itaque recusandae vitae atque! Reiciendis voluptatum molestiae autem consectetur corporis libero itaque quo mollitia quod! Corrupti doloribus veniam iusto soluta laborum saepe debitis reiciendis atque nihil eaque ducimus quo ullam ipsum, laboriosam velit vitae sint, eius molestiae unde, tempora hic ipsam? Cupiditate, beatae. Nostrum eos, id velit nisi libero exercitationem, et fugiat assumenda mollitia debitis deleniti, illum iusto. Officiis, ratione ex? Magni, impedit vel. Quam, eaque.";
step1.style.backgroundColor="rgb(132, 195, 247)";
step3.style.backgroundColor="rgb(132, 195, 247)";
step2.style.backgroundColor="rgba(233, 56, 138, 1)";
});
s3.addEventListener('click',function(){
    image.src="image/mon3.jfif";
    title.innerHTML="Step 3";
    content.innerHTML="step3 Lorem ipsum dolor sit amet consectetur adipisicing elit. Illum sint cumque quasi, amet impedit tempore necessitatibus iste. Ratione possimus perspiciatis sapiente, ex alias, ipsam sint beatae vel repellat aperiam corrupti porro et molestiae nobis itaque recusandae vitae atque! Reiciendis voluptatum molestiae autem consectetur corporis libero itaque quo mollitia quod! Corrupti doloribus veniam iusto soluta laborum saepe debitis reiciendis atque nihil eaque ducimus quo ullam ipsum, laboriosam velit vitae sint, eius molestiae unde, tempora hic ipsam? Cupiditate, beatae. Nostrum eos, id velit nisi libero exercitationem, et fugiat assumenda mollitia debitis deleniti, illum iusto. Officiis, ratione ex? Magni, impedit vel. Quam, eaque.";
step2.style.backgroundColor="rgb(132, 195, 247)";
step1.style.backgroundColor="rgb(132, 195, 247)";
step3.style.backgroundColor="rgba(233, 56, 138, 1)";
});