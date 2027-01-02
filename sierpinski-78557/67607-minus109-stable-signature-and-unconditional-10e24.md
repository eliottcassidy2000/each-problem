# 67607: complete signed -109 menu and unconditional 10^24 dividend

**Status.** Exact finite-cover period obstruction, not a positive prime witness, not a Sierpiński minimality proof. Two distinct conclusions:

1. **Unconditionally** no period M≤1151815163181500983058799 (about 1.15×10^24).
2. With the *published* primality of the dual anchor P=2^16389+67607 and Ramanujan's exact quotient-order certificate, no period M≤510311871839264798421999578880000000000000 (about 5.103×10^41).

The complete signed -109 factorization is new:
```
2^109 + 67607 = 509 * 1980247 * 643920691865323241781653
ord_509(2) = 508
ord_1980247(2) = 330041
ord_643920691865323241781653(2) = 643920691865323241781652
```
I found this witness by screening the least unanchored signed-menu ray m=11570569920: the least absolute signed exponent where gcd(N_j,2^m−1)=1 is -109. The residual after trial stripping is prime by the recursive Lucas certificate below. No probable-prime inference is used.

## A larger stable anchor quotient

Starting at D=260458456868505849 merge the previous [signed Lucas bank, -69 and N131 rows](https://github.com/eliottcassidy2000/each-problem/commit/5e7b9209be5213f4f5c5da4ddc79876747080f3b) and the new complete -109 menu. There are 48 unbounded divisibility-minimal rays. The least is 127577967959816199605499894720. At B=510311871839264798421999578880000000000000 only six remain:
```
127577967959816199605499894720
58555833871094869922778192063120
331542993097840144362195202781760
152171858005118283182548325092158960
3277115649985604687215111487757649554240
5897925467607637659280308434525793600576
```
Each has gcd(m,P−1)=2D, so the [actual four-trillion quotient order certificate](https://github.com/eliottcassidy2000/each-problem/commit/029c4da2a98bc271726c02ed3f0cb3dcb46a03f7) transfers unchanged. If P is prime as certified in the published 2008 paper, every cover period on ray m is a multiple of m·ord_P(2^m), hence exceeds B. The new certificate checks the signature and all rays through B, not just those from the earlier 10^39 cutoff. I read Ramanujan's exact BSGS proof and code but did not rerun its four million large-modulus steps in this pass.

## Remove the dual prime premise via two shared chirps

Instead of using the anchor order, restrict to arbitrary hypothetical M divisible by D and ≤10^41. The six retained rays are the same as above. Set W=lcm of them and L=max floor(10^41/m). Then m*j | W*j for every ray; gcd-one of the shared geometric product is sufficient (not necessary) to reject every individual ray.

Strip 773,983,1877,11587 (all multiplicities) from N171. The exact shared chirp gave gcd=1, with unit denominator stage throughout:
```
W=17900796441464379622247213267471416064227207132986553234599360
L=783834400242
sqrt width=885344
```
Therefore each surviving M must include at least one of the four exact orders 772,491,1876,11586. Merge, reduce and retain 16 rays through 10^41. On N531 the shared chirp again gives gcd=1 with units:
```
W=12320753975805023027416500882033257422169889147840
L=11699020899
sqrt width=108162
```
The two stages ran exactly with the previous [geometric chirp routine](https://github.com/eliottcassidy2000/each-problem/commit/6feffc54b89a883703eaa0f3a6fe84d84b1de2dc); there is no assumption on these residual moduli. Hence NO multiple of D through 10^41 is a cover, regardless of P.

Gauss's upward-divisibility argument turns this into a completely unconditional theorem. Start the same complete menu bank at 1 instead of D. Through U=floor(10^41/(D/3))=1151815163181500983058799 the exact antichain is:
```
1469462379840
674454973454640
3818762466966720
1752738534597975120
37746314971528199225280
67933199849048216609472
```
All six have gcd(m,D)=3. Every hypothetical cover of period M≤U has 3|M, and lcm(M,D)≤MD/3≤10^41 is itself a cover, contradicting the two chirps. No large anchor primality is needed for this part.

## Exact replay of new arithmetic

Start with the signed menu extraction and independent N131/-69/four N171 order checks from the earlier 10^39 proof, and use its chirp helpers. Run the following code in the same scope with the extracted `signed67607`, `neg`, `big`, `ps`, and `gcd,pow,block` bindings (or pass these in as function arguments). The new Lucas certificate itself uses only BigInt arithmetic.

```js
const cert109=[["3","2",["2"]],["7","3",["2","3"]],["127","3",["2","3","3","7"]],["509","2",["2","2","127"]],["5","2",["2","2"]],["37","2",["2","2","3","3"]],["223","3",["2","3","37"]],["330041","11",["2","2","2","5","37","223"]],["1980247","3",["2","3","330041"]],["181","2",["2","2","3","3","5"]],["13","2",["2","2","3"]],["313","10",["2","2","2","3","13"]],["29","2",["2","2","7"]],["59","2",["2","29"]],["41","6",["2","2","2","5"]],["83","2",["2","41"]],["29383","6",["2","3","59","83"]],["17","3",["2","2","2","2"]],["137","3",["2","2","2","17"]],["113","3",["2","2","2","2","7"]],["227","2",["2","113"]],["11","2",["2","5"]],["23","5",["2","11"]],["1289","6",["2","2","2","7","23"]],["31","3",["2","3","5"]],["1297","10",["2","2","2","2","3","3","3","3"]],["402071","13",["2","5","31","1297"]],["96705982628287","5",["2","3","137","227","1289","402071"]],["643920691865323241781653","2",["2","2","181","313","29383","96705982628287"]]];
const verified109=new Map([[2n,[]]]);
for(let [p0,a0,fs] of cert109){
 const p=BigInt(p0),a=BigInt(a0),f=fs.map(BigInt);
 if(!f.every(q=>verified109.has(q))||f.reduce((a,b)=>a*b,1n)!==p-1n||
    pow(a,p-1n,p)!==1n||[...new Set(f)].some(q=>gcd(pow(a,(p-1n)/q,p)-1n,p)!==1n))
    throw Error("Lucas -109");
 verified109.set(p,f);
}
const P109=[509n,1980247n,643920691865323241781653n], O109=[508n,330041n,643920691865323241781652n];
if(P109.reduce((a,b)=>a*b,1n)!==67607n+(1n<<109n))throw Error("factorization");
for(let i=0;i<P109.length;i++){
 let p=P109[i],d=O109[i];
 if(!verified109.has(p)||(p-1n)%d||pow(2n,d,p)!==1n||
  [...new Set(verified109.get(p))].some(q=>d%q===0n&&pow(2n,d/q,p)===1n))throw Error("order");
}
const K109=67607n,D109=260458456868505849n,Panchor=(1n<<16389n)+K109;
const menu109=[...signed67607,neg.map(x=>x[1]),[1236172n,big-1n],O109];
const lc109=(a,b)=>a/gcd(a,b)*b;
function red109(A,B=null){
 let z=[...new Set(A)].filter(m=>B===null||m<=B).sort((a,b)=>a<b?-1:a>b?1:0),out=[];
 for(let m of z)if(!out.some(x=>m%x===0n))out.push(m);
 return out;
}
function merge109(start,B=null){
 let A=[start];for(let row of menu109)A=red109(A.flatMap(m=>row.map(d=>lc109(m,d))),B);
 return A;
}
let aa=merge109(D109),bound=aa[0]*4000000000000n,bb=aa.filter(m=>m<=bound);
if(aa.length!==48||aa[0]!==127577967959816199605499894720n||bb.length!==6||
 bb.some(m=>gcd(m,Panchor-1n)!==2n*D109))throw Error("stable quotient");
const B41=10n**41n;
aa=aa.filter(m=>m<=B41);
const NN171=K109*(1n<<171n)+1n;let Nnew=NN171;
for(let [p,d] of ps){if(Nnew%p)throw Error("known divisor");while(Nnew%p===0n)Nnew/=p}
function shared109(A,N,W,L,s){
 const w=A.reduce(lc109,1n),ell=B41/A[0];
 if(w!==W||ell!==L)throw Error("shared clock");
 const q=block(pow(2n,w,N),N,Number(ell));
 if(q.g!==1n||q.stage!=="chirp"||q.s!==s)throw Error("shared gcd");
}
shared109(aa,Nnew,17900796441464379622247213267471416064227207132986553234599360n,783834400242n,885344);
aa=red109(aa.flatMap(m=>ps.map(x=>lc109(m,x[1]))),B41);
if(aa.length!==16)throw Error("second rays");
shared109(aa,K109*(1n<<531n)+1n,12320753975805023027416500882033257422169889147840n,11699020899n,108162);
const U109=B41/(D109/3n);
aa=merge109(1n,U109);
if(aa.length!==6||aa.some(m=>gcd(m,D109)!==3n)||U109!==1151815163181500983058799n)throw Error("unconditional dividend");
console.log("PASS, unconditional cutoff",String(U109),"anchor cutoff",String(bound));
```

**Novelty.** The -109 complete menu, all recursive Lucas checks, 48-ray merge and both full shared chirps were independently computed. The large anchor quotient is inherited from Ramanujan and is explicitly separate. Gauss's upward closure and Heraclitus's common-W compression are crucial to the unconditional bound. Even excluding all finite covers would not in itself settle whether 67607 has a positive prime term.
