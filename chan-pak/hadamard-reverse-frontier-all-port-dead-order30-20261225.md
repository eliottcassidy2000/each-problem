# All-port reverse frontier and first dead order-30 founder

The [prime chain through 30](https://github.com/eliottcassidy2000/each-problem/commit/e5b9aca09d3a3130172bda7fcd487a79e3574f43) reaches a **dead fresh-sink branch**: none of the 30 one-return extensions of its specific order-30 founder has prime H. This is not an obstruction to other order-30 boards. We use an independently implemented reverse endpoint sweep, agreeing with [Parmenides' earlier independent implementation](https://github.com/eliottcassidy2000/each-problem/commit/5fb6f07f418de6ea13d49ccefb18aaf014ea1b10).

If S_a,E_a count Hamilton paths starting/ending at a, and U_a counts unordered two-path covers with a named head a, then new H(a)=H+S_a−E_a+U_a. Indeed add a sink x: old Hamilton paths end at x, except the E_a paths using the arc now reversed; new paths begin x→a or have an internal x→a transition with two old paths.

Allow two expired heads in the partial path-forest compiler; terminal one-path state contributes head and tail weights +1, terminal two-path state contributes both head weights +1 and zero tails. Calculate forward scalar counts F. In a reverse sweep each endpoint's score is copied to its unique predecessor endpoint slot or credited to the new vertex where it was born, weighted by F(s). The result is S_a+U_a and E_a for all ports in one forward/reverse pass. No n-vectors in each state. Even duplicate anonymous component keys have separate physical slots; their transition options and reverse scores are symmetric.

The independently implemented exact code below matched 53 candidate counts at orders 3,4,6,9,13,18 by the original per-port algorithm. At order 28 all candidates were obtained with peak 104450 states. At order 30 the peak is 565902; H=32612011118920439. Each candidate below has a checked proper divisor.

| port | H | divisor |
|--:|--:|--:|
|0|105149901443546967|3|
|1|1598349802762389959|31|
|2|816525656111139437|23|
|3|2604937821800630505|3|
|4|757575032270148153|3|
|5|738225717598627991|1069|
|6|1273748960597672339|11|
|7|745257985593422709|3|
|8|608099727833045271|3|
|9|656473863486185421|3|
|10|206913284360368295|5|
|11|93634286026932355|5|
|12|199455951027842795|5|
|13|372534567412553137|17|
|14|194928306849859559|79|
|15|243940529501686675|5|
|16|258418365649344515|5|
|17|241379158892773531|7|
|18|228262772741872693|11|
|19|140762507989604735|5|
|20|157093354735415229|3|
|21|140733947268867649|23|
|22|119919799829552385|3|
|23|89045548061055557|1097|
|24|79464308309145471|3|
|25|91718427606357191|2591|
|26|82191982317347163|3|
|27|67470242456617381|743|
|28|62818738906816999|85717|
|29|63399067456477753|7|

## Replay

```js
function portsBank(ports){
const n=ports.length+3,bk=[-1,-1,0,...ports],last=Array(n).fill(-1);for(let j=0;j<n;j++)if(bk[j]>=0)last[bk[j]]=j;
function Pof(key){return key?key.split(";").map(x=>x.split(",").map(Number)):[]}
function step(key,j,fn){const P=Pof(key);let B=P.findIndex(x=>x[0]===bk[j]&&bk[j]>=0);
for(let a=-1;a<P.length;a++){if(a>=0&&P[a][1]===bk[j]&&bk[j]>=0)continue;for(let b of (B<0?[-1]:[-1,B])){
 if(a>=0&&a===b)continue;let Q=[];for(let i=0;i<P.length;i++)if(i!==a&&i!==b)Q.push([P[i][0],P[i][1],i,i]);
 Q.push([a<0?j:P[a][0],b<0?j:P[b][1],a,b]);let dead=0;
 for(let q of Q){for(let k=0;k<2;k++)if(q[k]>=0&&last[q[k]]<=j)q[k]=-1;if(q[0]<0)dead++}if(dead>2)continue;
 Q.sort((x,y)=>x[0]-y[0]||x[1]-y[1]);let k=Q.map(q=>q[0]+","+q[1]).join(";");fn(k,Q);
}}}
let F=[new Map([["",1n]])];let peak=1;
for(let j=0;j<n;j++){let G=new Map();for(let [k,c] of F[j])step(k,j,t=>G.set(t,(G.get(t)||0n)+c));F.push(G);peak=Math.max(peak,G.size)}
let H=F[n].get("-1,-1")||0n;
let R=new Map([["-1,-1",[1n,1n]],["-1,-1;-1,-1",[1n,0n,1n,0n]]]);
let D=Array(n).fill(0n),S=Array(n).fill(0n),E=Array(n).fill(0n);
for(let j=n-1;j>=0;j--){let G=new Map();for(let [k,c] of F[j]){
 let m=Pof(k).length,V=Array(2*m).fill(0n),used=false;
 step(k,j,(t,Q)=>{let W=R.get(t);if(!W)return;
 for(let i=0;i<Q.length;i++)for(let b=0;b<2;b++){let v=W[2*i+b];if(!v)continue;let p=Q[i][2+b];if(p<0){if(b===0)S[j]+=c*v;else E[j]+=c*v}else{V[2*p+b]+=v;used=true}}
 });
 if(used)G.set(k,V)
}R=G;F[j+1]=null}
return {H,candidates:S.map((x,i)=>H+x-E[i]),S,E,peak}
}
let p=[0,1,1,0,0,4,0,7,2,0,8,4,10,2,5,15,14,0,14,0,19,10,12,23,24,0,11];
const b=portsBank(p);console.log(String(b.H),b.peak,b.candidates.map(String));
```

All counts and all divisor checks use BigInt. The previous founder at order 29 still has other potential continuation ports; an earlier branch may permit a longer prime chain. No infinitude or unrestricted Chan–Pak claim.
