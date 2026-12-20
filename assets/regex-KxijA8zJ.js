onmessage=({data:{source:t,text:a}})=>{try{const s=[];for(const e of a.matchAll(new RegExp(t,"gu")))if(s.push(e.index+" · "+JSON.stringify(e[0].slice(0,300))),s.length>=200){s.push("First 200 matches shown");break}postMessage(s.join(`
`)||"No matches")}catch(s){postMessage(s.message)}};
