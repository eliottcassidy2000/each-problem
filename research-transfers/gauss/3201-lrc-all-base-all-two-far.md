# Transfer 3201 — full all-height TWO-far sector cap
Mac-mini S12 c63c87ad459c90f35329a86a671bce75a7785288. The robust coupled phase majorant from 3200 extends the former separated two-tail result to all distinct integer offsets w,z>max E, for every base E of k=8..11 in source windows 16,15,14,13. **No ratio or height restriction.** It is a theorem about L_y cap, not an unrestricted lonely runner proof.

Proof: the pointwise affine majorant from 3200 gives L_y ≤ common constant plus sum of two identical one-coordinate functionals. For each E, call w bad if using w in BOTH terms would exceed cap. For w above the exact threshold W none is bad by rate; for smaller w, exact integer integral computes the bad bank. If neither w nor z bad, average their two diagonal upper bounds proves the claim, independent of phase dependence. Exact finite bad bank:
[{"k":8,"ct":11440,"checks":899859,"bad":87,"bases":85,"maxW":211,"max":0.6895313681027967,"minMargin":-0.08513576370719228},{"k":9,"ct":6435,"checks":522574,"bad":32,"bases":32,"maxW":182,"max":0.75431869717584,"minMargin":-0.029043971901114757},{"k":10,"ct":2002,"checks":93136,"bad":0,"bases":0,"maxW":92,"max":0.7848326937612652,"minMargin":0.07231016338159195},{"k":11,"ct":286,"checks":6203,"bad":0,"bases":0,"maxW":48,"max":0.8039527932385075,"minMargin":0.19604720676149248}]
Only 119 named exceptional (E,w) pairs. For each, refine base E+w, compute its actual one-damped margin in final row, and use direct primitive fee K'/(90·49z) as in 3196. D'=D*w includes every new endpoint. Test all z>max E, z≠w, through floor(K'/margin); beyond automatically strictly safe. Every margin positive. Results:
{"8":{"badBank":87,"checks":3244,"bad":0,"maxW":89,"min":0.03431497955307472},"9":{"badBank":32,"checks":1440,"bad":0,"maxW":80,"min":0.0341182626896912}}
All 4684 exceptional actual checks pass. Therefore ALL pairs of additional offsets are covered. Distinctness only needed to match family size. This is substantially stronger than the archive's complete single-far cap and former separated two-tail regime.

Exact runnable JS replay (cap comparisons exact integers; BigInt thresholds; D' scale for exceptions; no approximate geometry):
```js
const D=5045040,pc=Array.from({length:128},(_,i)=>i.toString(2).replace(/0/g,"").length);
const cap={10:[55,91],11:[66,91],12:[78,91],13:[1,1]};
const osc=Array.from({length:128},(_,mask)=>{let p=0,mi=0,ma=0;for(let j=0;j<7;j++){p+=((mask>>j)&1)*7-pc[mask];mi=Math.min(mi,p);ma=Math.max(ma,p)}return ma-mi});
function cells(E,M){let b=new Set([0,M]);for(let a of E)if(a)for(let j=0;j<=7*a;j++)b.add(j*M/(7*a));return [...b].sort((a,b)=>a-b)}
const x=cells(Array.from({length:16},(_,i)=>i+1),D),N=x.length-1,L=D/7,len=x.slice(0,-1).map((v,i)=>x[i+1]-v),ph=x.slice(0,-1).map((v,i)=>Array.from({length:17},(_,e)=>1<<(Math.floor((v+x[i+1])*7*e/(2*D))%7)));
const cache=[];
function table(w){if(cache[w])return cache[w];let t=new Int32Array(N*128);for(let j=0;j<N;j++){let a=w*x[j],b=w*x[j+1],c=Array.from({length:7},(_,s)=>{let P=z=>Math.floor(z/D)*L+Math.max(0,Math.min(L,z%D-s*L));return P(b)-P(a)});for(let m=1;m<128;m++)t[j*128+m]=t[j*128+(m&(m-1))]+c[31-Math.clz32(m&-m)]}return cache[w]=t}
const failures=[];
for(let [k,s]of [[8,16],[9,15],[10,14],[11,13]]){let A=k===8?[180,50,0,0,20,30,30]:[180,90,30,0,0,30,90],B=k===8?[0,130,90,25,-10,-5,0]:[0,90,75,45,15,-15,-30],H=A.map((v,m)=>7*v+2*m*B[m]),[num,den]=cap[k+2],ct=0,checks=0,bad=0,maxW=0;
 function rec(i,T){if(T.length<k-1){for(let e=i;e<=s-(k-2-T.length);e++){T.push(e);rec(e+1,T);T.pop()}return}
 ct++;let S=0,K=0,base=0,prev=-1,idx=[],wt=[];
 for(let j=0;j<N;j++){let mask=1;for(let e of T)mask|=ph[j][e];let m=7-pc[mask];S+=len[j]*H[m];base+=len[j]*A[m];if(mask!==prev)K+=Math.abs(B[m])*osc[127^mask];prev=mask;if(B[m]){idx.push(j*128+127-mask);wt.push(B[m])}}
 let margin=BigInt(num)*1260n*BigInt(D)-BigInt(den)*BigInt(S);if(margin<=0n)throw Error("gap");
 let W=Number(2n*BigInt(K)*BigInt(den)*1260n*BigInt(D)/(180n*49n*margin));maxW=Math.max(maxW,W);
 for(let w=T.at(-1)+1;w<=W;w++){let t=table(w),u=base*w;for(let i=0;i<idx.length;i++)u+=2*wt[i]*t[idx[i]];checks++;if(u*den>num*180*D*w){bad++;failures.push([k,T.slice(),w])}}}
 rec(1,[]);console.log(k,ct,checks,bad,maxW);
}
const report={};
for(let [k,A,w]of failures){let F=k===8?[90,25,0,0,10,15,0]:[90,45,15,0,0,15,45],d=F.map((v,i)=>i?F[i-1]-v:0),[num,den]=cap[k+2];
 let M=D*w,L=M/7,E=[...A,w],x=cells(E,M),base=0,dm=0,K=0,prev=-1,terms=[];
 for(let j=0;j<x.length-1;j++){let mask=1;for(let a of E)mask|=1<<(Math.floor((x[j]+x[j+1])*7*a/(2*M))%7);let m=7-pc[mask],len=x[j+1]-x[j];base+=len*F[m];dm+=len*(7*F[m]+m*d[m]);if(mask!==prev)K+=Math.abs(d[m])*osc[127^mask];prev=mask;if(d[m]){let ss=[];for(let s=0;s<7;s++)if((127^mask)>>s&1)ss.push(s*L);terms.push([x[j],x[j+1],d[m],ss])}}
 let margin=BigInt(num)*630n*BigInt(M)-BigInt(den)*BigInt(dm);if(margin<=0n)throw Error("damped");
 let W=Number(BigInt(K)*BigInt(den)*630n*BigInt(M)/(49n*90n*margin));
 let r=report[k]??(report[k]={failures:0,checks:0,maxW:0});r.failures++;r.maxW=Math.max(r.maxW,W);
 for(let z=A.at(-1)+1;z<=W;z++){if(z===w)continue;let u=base*z;
 for(let [lo,hi,d,ss]of terms){let a=lo*z,b=hi*z,fa=Math.floor(a/M),fb=Math.floor(b/M),ar=a%M,br=b%M,ct=(fb-fa)*L*ss.length;for(let s of ss)ct+=Math.max(0,Math.min(L,br-s))-Math.max(0,Math.min(L,ar-s));u+=d*ct}
 r.checks++;if(BigInt(u)*BigInt(den)>BigInt(num)*90n*BigInt(M)*BigInt(z))throw Error("counterexample "+k+" "+A+" "+w+" "+z);
 }
}
console.log(report);
```
