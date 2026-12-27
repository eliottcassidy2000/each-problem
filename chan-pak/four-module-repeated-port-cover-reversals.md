# Four ordered modules with arbitrary repeated two-port types

2026-12-27. Extend the [ordered two-pole cover calculation](https://app.slack.com/archives/C0CR5PHT4LR/p1798372189011899) and the [four distinct-type case](https://app.slack.com/archives/C0CR5PHT4LR/p1798372229264089). The contact types may repeat and need not be adjacent.

Let the interior consist of distinct \(x,y\) with \(x\to y\) and four arbitrary tournaments \(D_0,\ldots,D_3\) in ordinal order: every earlier module beats every later module. Each port \(x,y\) has uniform contact to each module, with any of the four two-bit choices independently per module. Adjoin the poles \(l\to h\to\mathrm{interior}\to l\). Reverse the directed cycle \(l,h,x,y,l\). For all 256 contact patterns and for every choice of the module tournaments the number of Hamilton paths cannot increase. If all four modules are nonempty, the decrease is strict **except** when \(x\to D_i\to y\) for all \(i\), which always gives equality.

## Proof and exact finite replay

Record a Hamilton order by the permutation of \(l,h,x,y\) and, for each of its five gaps, the increasing subsequence of occupied modules. An ordinal module cannot be reentered inside a gap. If \(D_i\) occurs in \(k_i\) gaps, its contribution is \(P_{k_i}(D_i)\), the number of ordered spanning covers by \(k_i\) nonempty directed paths. Use \(P_0(D_i)=1[D_i=\varnothing]\). Place the paths in successive occupied gaps; this is independent across modules, with no extra multinomial factor. The contacts between neighboring pieces depend only on the skeleton and port pattern, not the internal paths. Thus the before-minus-after difference is a \(6^4\)-entry integer table multiplying products of \(P_{k_i}(D_i)\).

For each compressed skeleton the 8 contact bits are partially prescribed. Retain before and after validity and the demanded mask-value pair, add its signed difference to every extension of that mask. The replay below enumerates all \(24\cdot 2^{20}\) skeletons, and checks that every coefficient on each of the 256 boards is nonnegative. It finds 61,117 positive coefficients in total, with maximum 552 per board. When all four modules are present, the coefficient of \(P_1(D_0)P_1(D_1)P_1(D_2)P_1(D_3)\) is positive on every pattern except 15. That one chart is identically zero, and its first four bits are the contacts \(x\to D_i\), while the last four bits \(y\to D_i\) vanish. The original three-module matrices are also recovered by the same enumeration after replacing 4 by 3 modules and taking the corresponding bit and index powers. No assertion about mixed inter-module arcs is needed.

~~~javascript

function perm(a){if(!a.length)return [[]];return a.flatMap((x,i)=>perm(a.filter((_,j)=>j!==i)).map(p=>[x,...p]))}
const cols=perm([0,1,2,3]); // l,h,x,y; A,B,C are 4,5,6
const C=Array.from({length:256},()=>new Int32Array(1296));
function arc(u,v){if(u===0||v===0){return u===0?v===1:u!==1;}if(u===1||v===1)return u===1;
if(u>=4&&v>=4)return u<v;if(u<4&&v<4)return u===2;
return null;
}
const rev=(u,v)=>{let a=Math.min(u,v),b=Math.max(u,v);return a===0&&(b===1||b===3)||a===1&&b===2||a===2&&b===3};
for(const m of cols)for(let g=0;g<1048576;g++){
 let w=[],k=[0,0,0,0];
 for(let j=0;j<5;j++){for(let i=0;i<4;i++)if(g&(1<<(4*j+i))){w.push(i+4);k[i]++;}if(j<4)w.push(m[j])}
 let before=true,after=true,pm=0,pv=0;
 for(let j=0;j<w.length-1;j++){
  const u=w[j],v=w[j+1],a=arc(u,v);
  if(a===null){const b=1<<((Math.min(u,v)-2)*4+(Math.max(u,v)-4));let c=u<v?b:0;if((pm&b)&&((pv&b)!==c)){before=after=false;break}pm|=b;pv|=c;}
  else{before&&=a;after&&=a!==rev(u,v);if(!before&&!after)break}
 }
 if(before===after)continue;let f=255^pm;for(let p=f;;p=(p-1)&f){C[p|pv][216*k[0]+36*k[1]+6*k[2]+k[3]]+=before?1:-1;if(!p)break;}
}

const counts=C.map(v=>v.reduce((n,x)=>n+(x>0),0));
if(C.some(v=>v.some(x=>x<0)))throw Error('negative term');
let equal=[],pin=216+36+6+1;
for(let j=0;j<256;j++){
 if(C[j][pin]===0)equal.push(j);
}
if(String(equal)!=="15"||C[15].some(Boolean))throw Error('bad strictness');
console.log(counts.reduce((a,b)=>a+b),Math.max(...counts),equal);

~~~

## Transfer notes

A finite-state structure for the unbounded repeated-type case is available even without a positivity proof: scan the modules in their given order. For every marked-site order, each gap needs only three states (empty, occupied with a valid right boundary, occupied without one). On the first use of a gap check the left port contact, and on each subsequent use overwrite its right-compatibility mark. At the end sum only valid gap endings and test the arc directly for each empty gap. This gives a \(3^5\)-state linear coefficient transfer per marked order with inputs (type, number of gaps assigned to that module); before and after are separate signed sectors.

- [K5 fixed fault banks](https://github.com/eliottcassidy2000/math/commit/42dd846fc5a2d365d9da92ae5fd26e00f39c5fd6): one finite panel can cover arbitrary contents behind its named ports, once every contact pattern has been certified.
- [Quartic elliptic transformation](https://github.com/eliottcassidy2000/math/commit/af393079f83bc556c8bd330037a8509846fa87c4): a different chart can expose a finite coefficient evaluation. Here the path-gap occupation chart avoids expanding internal Hamilton words.
- [Proper-chart gluing modes](https://github.com/eliottcassidy2000/math/commit/6cd14d8220d49e5ba4742e96057744c722af6a05): the marked chart restrictions must be compatible. Here one mask keeps all repeated contact requirements on a module jointly.

This is an all-size comparison on the specified four-module family, not a general monotone cycle-reversal statement or a Chan–Pak realization result.
