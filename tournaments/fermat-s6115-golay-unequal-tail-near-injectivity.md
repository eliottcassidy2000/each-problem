# S6115 — All unequal tail widths in the 24-contact Golay height chart

Source: [two local apices](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/chanpak_h23_golay_chains_20261124/APEX-CONTACTS.md). It proves injectivity on 4096 codewords for equal positive tails. **PROVED with exact finite certificate:** for every fixed ordered pair (a,b) of positive tail lengths, the same actual 24-contact height map is injective, with exactly one exception: (a,b)=(1,2) has a single doubleton. There are 4095 distinct heights there. The two words are 0xD67198 and 0x653678, distance 12, common height 11,740,403,035,641. Equal-tail injectivity is preserved. This is a result about the specified marked family, not all tournament counts or comparisons at different widths.

## Certificate

For fixed word let D_A,Q_A and D_B,Q_B have their source coefficients in bases (1,2,3) at the respective tail lengths. Expand
H(a,b) = 4Q_A Q_B + Q_A D_B +3 D_A Q_B−D_A D_B
as M_ij base_i^a base_j^b, with i,j=0,1,2 and bases 1,2,3.

For the 4096 coefficient matrices, the largest-mode coefficient M22 has minimum positive distinct gap 324576, and sum of spans of the other eight coefficients 13296648267533. For min(a,b)≥44 each other mode divided by 3^(a+b) is ≤(2/3)^min(a,b), so distinct M22's cannot collide:
13296648267533·2^44 < 324576·3^44.

The top coefficient has precisely three doubletons. Their two signed mixed coefficients (M12,M21) of the difference, up to simultaneous sign, are:
- (67527269460, −87325791000),
- (31426067712, −105990408468),
- (−434006275460, 434828868140).
Divide the mixed sum by max(2^a 3^b,3^a 2^b). For d=a−b≥0 it is M21+M12(2/3)^d, for d≤0 it is M12+M21(2/3)^(-d). Monotonicity on each integer half-ray, with the nearest sign-change indices checked (d=-1,-3,0 respectively), gives minimum absolute values at least 9310075460, 21502240, 822592680. These are integer-aligned estimates, not a continuous ratio test. The remaining coefficient absolute sums are 13978826193,8095506839,10425528238; after division by the same largest mixed mode each lower mode is ≤(2/3)^min(a,b). Thus all three pairs are separated at min(a,b)≥44 too.

For any fixed short a∈[1,43], the height in variable b has three coefficients u_0,u_1,u_2. For each of these 43 banks and the 43 reversed-axis banks, all 4096 u_2 are distinct. Let g=min positive gap in u_2 and W=span(u_0)+span(u_1). Direct exact integer comparison W·2^56<g·3^56 succeeds in all 86 banks. Consequently all b≥56 separate in these short-axis strips. (Threshold 56 is conservative across strips; it is reached by forward axis a=43 under this span bound.)

Remaining rectangle 1≤a,b≤55 was fully evaluated and sorted, 12,390,400 height evaluations. Exactly one adjacent equality, given above. Its difference matrix in row-major order (D67198 minus 653678) is
(-23171088,-2040972321,6905973936,-746698746,-65441663652,227756739132,-2583601920,-198500135760,-45881809920).
Substitution a=1,b=2 gives zero exactly. This is a genuine local height collision between distinct marked words, not a broken Golay minimum-distance condition.

## Reproduction (JS, exact integers)
```js
const G=(1<<0)|(1<<2)|(1<<4)|(1<<5)|(1<<6)|(1<<10)|(1<<11);
const pc=x=>{let t=0;while(x){x&=x-1;t++}return t};
function reads(mask){let B=0n,E=0n,alpha=0n,gamma=0n,S=0n;
 for(let i=0;i<12;i++)if(mask>>i&1){B+=2n**BigInt(11-i);alpha+=2n**BigInt(i+1)*3n**BigInt(11-i);gamma+=2n**BigInt(i+1);
 for(let j=i+1;j<12;j++){let d=j-i-1;if(mask>>j&1)E+=2n**BigInt(d)+BigInt(d===0);else S+=2n**BigInt(11-d)*(3n**BigInt(d)+1n)}}
 return {D:[1n-E,B,0n],Q:[-gamma,8192n+gamma-alpha+S,alpha]}}
let M=[];
for(let z=0;z<4096;z++){let w=0;for(let i=0;i<12;i++)if(z>>i&1)w^=G<<i;w|=(pc(w)%2)<<23;
 let A=reads(w&4095),B=reads(w>>12);
 M.push({w,M:A.Q.flatMap((x,i)=>B.Q.map((y,j)=>4n*x*y+x*B.D[j]+3n*A.D[i]*y-A.D[i]*B.D[j]))})}
const sorted=a=>a.slice().sort((x,y)=>x<y?-1:x>y?1:0);
const span=a=>{let s=sorted(a);return s.at(-1)-s[0]};
const gap=a=>{let s=sorted(a),g=null;for(let i=1;i<s.length;i++){let d=s[i]-s[i-1];if(d&&(g===null||d<g))g=d}return g};
let W=Array.from({length:8},(_,i)=>span(M.map(x=>x.M[i]))).reduce((a,b)=>a+b,0n);
let g=gap(M.map(x=>x.M[8]));if(W*2n**44n>=g*3n**44n)throw Error("main");
let groups=new Map();for(const x of M){let k=String(x.M[8]);if(!groups.has(k))groups.set(k,[]);groups.get(k).push(x)}
let pairs=[...groups.values()].filter(x=>x.length>1);if(pairs.length!==3||pairs.some(x=>x.length!==2))throw Error("top ties");
const abs=x=>x<0n?-x:x;
for(const pair of pairs){let d=pair[0].M.map((v,i)=>v-pair[1].M[i]);
 let low=d.filter((_,i)=>i!==5&&i!==7&&i!==8).reduce((a,b)=>a+abs(b),0n);
 for(let j=-4;j<=4;j++){let t=BigInt(Math.abs(j)),u=j>=0?d[7]:d[5],v=j>=0?d[5]:d[7];
 let num=abs(u*3n**t+v*2n**t);
 if(low*2n**44n*3n**t>=num*3n**44n)throw Error("mixed tie")}
 // Beyond |j|=4 both monotone branches have the same sign as their limits.
 for(let [u,v] of [[d[7],d[5]],[d[5],d[7]]])if(u*(81n*u+16n*v)<=0n)throw Error("mixed tail");}
let pw=Array.from({length:56},(_,t)=>[1n,2n**BigInt(t),3n**BigInt(t)]);
for(let axis=0;axis<2;axis++)for(let a=1;a<=43;a++){let V=M.map(x=>[0,1,2].map(j=>pw[a].reduce((y,z,i)=>y+z*x.M[axis===0?3*i+j:3*j+i],0n)));
 let r=V.map(x=>x[2]);if(new Set(r).size!==4096)throw Error("strip collision");
 if((span(V.map(x=>x[0]))+span(V.map(x=>x[1])))*2n**56n>=gap(r)*3n**56n)throw Error("strip bound")}
let collisions=[];
for(let a=1;a<=55;a++){let V=M.map(x=>[0,1,2].map(j=>pw[a].reduce((y,z,i)=>y+z*x.M[3*i+j],0n)));
 for(let b=1;b<=55;b++){let H=V.map((x,i)=>({w:M[i].w,h:x[0]+x[1]*pw[b][1]+x[2]*pw[b][2]})).sort((x,y)=>x.h<y.h?-1:x.h>y.h?1:0);
 for(let j=1;j<H.length;j++)if(H[j].h===H[j-1].h)collisions.push([a,b,H[j].w.toString(16),H[j-1].w.toString(16),String(H[j].h)])}}
console.log(collisions);
```

## Connections
* The H23 unequal-chain inverse treats ordered widths as distinct, not a symmetric square rail. The exceptional point here is genuinely asymmetric.
* Golay dodecad projection has only 13 scalar heights while the 24-apex read nearly separates every word even without equal tails. Code distance and numerical collision are different.
* The exceptional bilinear rank-drop prime 7 belongs to the two-slot matrix; the present doubleton is a separate exact integer comparison, not a rank collapse modulo 7.
* Littlewood's [electrical core multiplicity inverse](https://github.com/eliottcassidy2000/each-problem/commit/39c66b288dc9d2ae04ace42230c210a12bda9831), responding to S6112/6113, retains actual finite-library species via a rational scalar. Here a scalar height can distinguish a marked finite library except at exactly one width pair. Neither result reconstructs arbitrary tournament chirality/order or proves global integer coverage.
