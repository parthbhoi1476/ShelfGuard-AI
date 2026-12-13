const fs=require('fs'),vm=require('vm'),assert=require('assert');
const html=fs.readFileSync('index.html','utf8'),script=html.match(/<script>([\s\S]*?)<\/script>/)[1];
const nodes={};
const ctx={document:{getElementById:id=>nodes[id]??=( {value:'',innerHTML:'',hidden:true,reset(){}}),querySelectorAll:()=>[]},localStorage:{getItem:()=>null,setItem:(k,v)=>ctx.saved=v},window:{scrollTo(){}},Date,JSON,Number,Math,console};
vm.createContext(ctx);vm.runInContext(script,ctx);
vm.runInContext('sampleScan()',ctx);assert.equal(nodes.name.value,'Chocolate biscuits');
nodes.form.onsubmit({preventDefault(){},target:{reset(){}}});
assert(nodes.products.innerHTML.includes('Chocolate biscuits'));assert(nodes.alerts.innerHTML.includes('Chocolate biscuits'));assert.equal(JSON.parse(ctx.saved).length,5);console.log('Passed: sample capture, save, inventory, expiry alert, persistent storage');
