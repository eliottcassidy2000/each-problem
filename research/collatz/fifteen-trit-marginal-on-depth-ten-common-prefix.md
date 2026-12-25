# Independent depth-ten seed replay of the 15-trit Collatz marginal

This cross-checks the [15-trit byte envelope](https://github.com/eliottcassidy2000/math/commit/00f328c8d8b56c9cc29975bd2094d0176f75530d), [Beatty folding](https://github.com/eliottcassidy2000/math/commit/23802365eb0c7fb166f3e7d0afb787a4d9065706), and [Euler's depth-ten common-prefix initialization](https://github.com/eliottcassidy2000/each-problem/commit/3e450a65700c56949f2739d5a607a3e274b37f12). It agrees with the independently reported depth-12/27-lift replay through depth 22, despite a different initial representation and actual adaptive storage widths.

Start with exact quotient winners to depth ten and the common mod-nine addresses, testing earlier and up-to-two-longer arrivals as in the seed source. Use the 12-trit envelope through arrival fourteen, preserving enough address precision to start the larger envelope at arrival fifteen. Then compare 14 and 15 on the same seed and underlying measure. In each bank the effective tested depth is K−1 if the Kth guard is Beatty-redundant, and K otherwise. After each guard retain just enough trits for the next one. Accumulate **multiplicities**, never multiply marginal masses.

| arrival | common denominator | depth-14 numerator | depth-15 numerator | difference |
|---:|---:|---:|---:|---:|
|15|75497472|1029745|1029745|0|
|16|301989888|3693225|3692375|850|
|17|603979776|6310540|6308890|1650|
|18|2415919104|22672045|22656000|16045|
|19|9663676416|82517765|82458465|59300|
|20|19327352832|144937670|144783315|154355|
|21|77309411328|528817960|528142485|675475|
|22|154618822656|925022155|923850225|1171930|

Multiply ratios by 3/4 for fractions of all odd starts. At 22 the 15-trit ratio is exactly the previously reported 2771550675/463856467968, or about 0.448126% of all odd starts after the prefactor. This is weaker than the cheap guard pushed through depth 40.

At arrivals 16 and 18, both compilers retain the same number of trits and the same number of occupied (r,E) states (164952 and 509392 respectively). The stronger guard can only remove words, hence its support at common storage precision is contained in the weaker support. Equal counts therefore prove the support sets are actually **identical**, although their weights differ. At the first new cut, arrival 16, the exponent layers E=18,20,22,24 each lose five unweighted multiplicities. At 17 the 15th guard itself is redundant, so the numerical difference there is inherited from arrival 16. A support-only replay would miss these cuts.

Archive lenses:
- [Finite shift graph in one actual Darby link](https://github.com/eliottcassidy2000/math/commit/bed1d9c57103dde301a156f19f31629680329714): use one common named carrier rather than separately resampled rows.
- [Zeckendorf wrap activity jet](https://github.com/eliottcassidy2000/math/commit/97515b351557658eb505969130dba85fed8e9cea): keep the moving weight, not just the support of occupied slots.
- [Golay disjoint price regions](https://github.com/eliottcassidy2000/math/commit/17682f06f64d0392168768bee52f32213acaba0e): a rank budget and the actual weight of a read are not the same objective.

Atlas A09/A13. This is an exact finite necessary set for least component seeds under the linked finite slope conditions. No pointwise Collatz conclusion.

## JavaScript replay

```js
const run=(MAX=18)=>{
const pow=Array.from({length:17},(_,i)=>3**i), cap=[0],END=MAX, MOD=pow[15];
for(let k=1;k<=END;k++){cap[k]=0;while((1n<<BigInt(cap[k]+1))<3n**BigInt(k))cap[k]++;}
const inv=(M)=>{let a=[1];while(a.length<=cap[END])a.push((a.at(-1)+(a.at(-1)%2?M:0))/2);return a};
let oldD=new Uint8Array([0]), oldOpt=new Uint16Array([0]), Tabs=[oldD], Opt=[oldOpt];
for(let j=1;j<=15;j++){
const M=pow[j],N=3*M,m=M/3,C=new Uint8Array(M),D=new Uint16Array(M);
let v=1,best=4*j+1;
for(let i=M+2*j;i>=0;i--){
const r=(v-1)/3, tr=r%3,free=tr===1?2+oldD[((4*r-1)/3)%m]:tr===2?1+oldD[((2*r-1)/3)%m]:4*j+1;
best=Math.min(best+2,free);
if(i<M){
 C[r]=best; const z=oldOpt[r%m],d=z>>6,c=z&63;D[r]=!z||2**(best-c)<pow[j-d]?64*j+best:z;
}
v=(v+((4-v%4)*(N%4)%4)*N)/4;
}
Tabs.push(C);Opt.push(D);oldD=C;oldOpt=D;
}
function Addr(p,B,E,j,a=0){
const N=3*pow[j];return ((pow[p]+B+3*pow[p]*a)%N*invs[j][E]%N-1)/3;
}
const invs=pow.slice(0,16).map(M=>inv(3*M)),Sh=[];
for(let k=1;k<=MAX+1;k++){Sh[k]=[];for(let j=1;j<=15;j++){let a=40n*3n**BigInt(Math.max(0,k-j)),b=39n*3n**BigInt(Math.max(0,j-k)),q=0;while(a>b){b*=2n;q++}while(a*2n<=b){a*=2n;q--}Sh[k][j]=q;}}
const bestW=[new Map()];
for(let p=1;p<=10;p++){
 const tab=new Map();const dfs=(k,E,B)=>{if(k===p){let r=Addr(p,B,E,p);let z=tab.get(r);if(z===undefined||E<(z%64)||(E===z%64&&B>Math.floor(z/64)))tab.set(r,64*B+E);return;}for(let h=1;E+h+p-k-1<=cap[p];h++)dfs(k+1,E+h,3*B+2**(E+(h%2?1:2)));};dfs(0,0,0);bestW.push(tab);
}
let prev=[{B:0,E:0,mask:511}];
for(let p=1;p<=10;p++){let next=[];for(const w of prev)for(let h=1;w.E+h<=cap[p];h++){
let E=w.E+h,B=3*w.B+2**(w.E+(h%2?1:2)),z=Addr(p,B,E,p);if(bestW[p].get(z)!==B*64+E)continue;let mask=w.mask;
for(let a=0;a<9;a++)if(mask>>a&1){let x=Addr(p,B,E,p+2,a);for(let j=1;j<=p+2;j++)if(j!==p&&E>=Tabs[j][x%pow[j]]+Sh[p][j]){mask^=1<<a;break;}}
if(mask)next.push({B,E,mask});
}prev=next;}
let raw=new Map();for(let w of prev)for(let a=0;a<9;a++)if(w.mask>>a&1){const z=Addr(10,w.B,w.E,14,a),key=w.E*MOD+z;raw.set(key,(raw.get(key)??0)+1);}
const level=(mp,k)=>{let v=0n;let byE=Array(cap[k]+1).fill(0);for(const [key,c] of mp)byE[Math.floor(key/MOD)]+=c;for(let E=k;E<=cap[k];E++){if(!Number.isSafeInteger(byE[E]))throw Error('count');v+=BigInt(byE[E])<<BigInt(cap[k]-E);}return [mp.size,v.toString(),(9n<<BigInt(cap[k])).toString(),.75*Number(v)/Number(9n<<BigInt(cap[k]))];};
const l0=level(raw,10);if(l0[1]!=="7975")throw Error('seed: '+l0);
const results={};
for(const K of [14,15]){
 let m=raw, out={10:l0};
 const rank=k=>k<15?12:Sh[k][K-1]-Sh[k][K]===1?K-1:K;
 for(let k=11;k<=MAX;k++){
  const J=rank(k),M=pow[J],outs=k<14?pow[14]:pow[rank(k+1)-1]; 
  const pM=k<15?pow[15]:M;
  const iV=inv(pM),aV=iV.map((_,h)=>h?Number((2n**BigInt(h%2?1:2)-2n**BigInt(h))%BigInt(3*pM))/3+1:0);
  let n=new Map();
  for(const [key,c] of m){let r=key%MOD,E=Math.floor(key/MOD);for(let h=1;E+h<=cap[k];h++){
  let x=(((3*r+aV[h])%pM+pM)%pM)*iV[h]%pM,ee=E+h;
  let code=Opt[J][x%M],j=code>>6,C=code&63;if(ee>=C+Sh[k][j])continue;
  let key2=ee*MOD+x%outs;n.set(key2,(n.get(key2)??0)+c);
  }}
  m=n;out[k]=[J,...level(m,k)]; 
 }
 results[K]=out;
}
return results;
};
console.log(JSON.stringify(run(22)));
```
