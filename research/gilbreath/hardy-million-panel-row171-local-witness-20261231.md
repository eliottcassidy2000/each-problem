# Literal 234-letter collar and row-171 witness on the uncapped mod105 million panel

Independent localization of Lagrange's [2^20-site full-language scanner](https://github.com/eliottcassidy2000/each-problem/commit/2d5282ac047321ddd3c5a42f45b714a00da8c96d), whose entire proof and scanner were read. His first right end supporting row 171 is 415155, with zero-based left end 414984. I use the same half-gaps beginning at 3→5, exact parity and uncapped dyadic buckets, no skipped-position tests. This is a witness in the relaxed compatible language, NOT a consecutive-prime or Gilbreath counterexample.

## Actual prefix and suffix masks

Sieve to 16,290,089, exactly 1,048,576 consecutive half-gaps after 3. Forward reachable mod105 mask just before gap 414984 is the singleton residue 26; backward feasible mask after gap 415155 is singleton 32. These are recovered by **shortest arbitrary-unit collars of length 17 and 45**, respectively, using literal exact mask multiplication. Thus the whole local register consists of 172 gap inputs plus 62 collar inputs, length 234. To check the minimality of the collars for this mask method, start with all units and scan every shorter suffix/prefix; the first that recovers the singleton is as stated. This is not a claim about a minimal predicate-only certificate.

Perform the local 172-letter column DP with these boundary masks and the full suffix feasibility at every internal step. Keys are exact columns through their last nonbinary entry, every erased tail given by the common XOR column. Same as the source's verified transition. Track all layers to retrospectively choose predecessors. I obtained peak 218,075 keys, sum 3,125,018 keys over the 172 layers, and 4,301 final keys. Backtracking a key with row-171 value 2 gives the literal local witness below. The genuine local word has value 0.

Even stronger, the witness can be inserted into the actual million-site tape **without changing any other site**: its total half-gap sum equals the original sum exactly, and both endpoint residues coincide with genuine prime residue 26/32. Every intermediate edited partial position is a unit mod105. Thus actual positions beyond the local block are unchanged, not just wheel residues.

## Exact local certificate

Local offsets are zero based; only these 28 changes are needed (not claimed minimum): `[[32,12,10],[33,13,15],[67,15,9],[68,8,6],[70,39,45],[71,22,18],[72,14,12],[73,6,8],[77,9,11],[79,15,9],[81,14,10],[83,73,87],[87,11,9],[88,13,11],[89,11,13],[90,6,8],[100,18,24],[101,15,9],[103,12,10],[104,7,5],[105,5,7],[106,10,12],[110,8,6],[111,27,29],[132,21,17],[133,20,24],[168,25,19],[170,9,15]]`. All other entries in the window, and outside it, equal the genuine values. Complete literal local word:
`[10,6,18,11,15,15,4,2,30,4,3,5,22,5,1,15,5,13,5,7,2,7,8,1,5,7,5,18,10,5,6,3,10,15,3,2,10,12,20,1,17,7,8,3,9,6,7,2,4,11,3,7,6,17,15,1,2,9,1,12,15,2,1,17,13,5,4,9,6,6,45,18,12,8,1,8,1,11,9,9,3,10,3,87,2,3,4,9,11,13,8,3,15,4,6,17,4,5,3,7,24,9,8,10,5,7,12,5,34,9,6,29,1,9,5,1,5,9,12,1,23,9,1,6,18,3,2,21,1,5,3,1,17,24,4,6,5,3,10,3,12,20,3,3,1,15,6,14,15,4,17,4,15,11,7,30,6,2,7,5,7,9,5,6,1,14,4,5,19,17,15,3]`.

### Reproducible direct verification (no global nonlinear DP needed)

```js
const N=1048576,B=16290089,left=414984,right=415155;
const sieve=new Uint8Array(B+1);sieve[0]=sieve[1]=1;
for(let p=2;p*p<=B;p++)if(!sieve[p])for(let j=p*p;j<=B;j+=p)sieve[j]=1;
let gaps=[],prev=3;for(let p=5;p<=B;p+=2)if(!sieve[p]){gaps.push((p-prev)/2);prev=p}
if(gaps.length!==N||prev!==B)throw Error("sieve");
const U=Array.from({length:105},(_,i)=>i).filter(i=>i%3&&i%5&&i%7).reduce((a,i)=>a|(1n<<BigInt(i)),0n),I=(1n<<105n)-1n;
const sh=(s,k)=>{k=BigInt((k%105+105)%105);return ((s<<k)|(s>>(105n-k)))&I};
function opts(h){let u=1;while(u<h)u*=2;let a=[];for(let x=Math.floor(u/2)+1;x<=u;x++)if((x-h)%2===0)a.push(x);return a}
let bank=new Map();for(let h=1;h<=128;h++)bank.set(h,opts(h));
function step(s,i,dir){let G=0n;for(let h of bank.get(gaps[i]))G|=sh(s,dir*2*h);return G&U}
let F=1n<<3n;
for(let i=0;i<left;i++){let G=0n;for(let h of bank.get(gaps[i]))G|=sh(F,2*h);if(i>=2)G&=U;F=G;}
let R=U;for(let i=N-1;i>right;i--)R=step(R,i,-1);
if(F!==1n<<26n||R!==1n<<32n)throw Error("boundary masks");
let Lc=-1,Rc=-1;for(let l=0;l<=100;l++){let x=U;for(let i=left-l;i<left;i++)x=step(x,i,1);if(x===F){Lc=l;break}}
for(let l=0;l<=100;l++){let x=U;for(let i=right+l;i>right;i--)x=step(x,i,-1);if(x===R){Rc=l;break}}
if(Lc!==17||Rc!==45)throw Error("collars");
let original=gaps.slice(left,right+1),changed=original.slice();
let edits=[[32,12,10],[33,13,15],[67,15,9],[68,8,6],[70,39,45],[71,22,18],[72,14,12],[73,6,8],[77,9,11],[79,15,9],[81,14,10],[83,73,87],[87,11,9],[88,13,11],[89,11,13],[90,6,8],[100,18,24],[101,15,9],[103,12,10],[104,7,5],[105,5,7],[106,10,12],[110,8,6],[111,27,29],[132,21,17],[133,20,24],[168,25,19],[170,9,15]];
for(let [i,a,b] of edits){if(changed[i]!==a||!bank.get(a).includes(b))throw Error("edit");changed[i]=b;}
let p=3;for(let i=0;i<left;i++)p+=2*gaps[i];
if(p%105!==26)throw Error("actual start");
let p0=p,q=p;for(let i=0;i<changed.length;i++){p+=2*original[i];q+=2*changed[i];if(q%3===0||q%5===0||q%7===0)throw Error("wheel");}
if(p!==q||p%105!==32)throw Error("exact sum");
function top(a){while(a.length>1)a=a.slice(1).map((x,i)=>Math.abs(x-a[i]));return a[0]}
if(top(original)!==0||top(changed)!==2)throw Error("top");
console.log({startPrime:p0,endPrime:p,Lc,Rc,changed:edits.length,original:top(original),edited:top(changed)});
```

All direct checks passed in the independent generator and verification. The short witness does not reprove the full million-panel row-172 result; it verifies its necessary lower-bound witness and collar localization, and confirms that a row-171 relaxed-language failure can be implemented using only 28 local replacements while preserving exact outer positions. The leading wall remains certified in Lagrange's original global scan.

Three archive connections: [two-ended ballot clocks](https://github.com/eliottcassidy2000/math/commit/e303faf91e8170b088ac8f66f585106c0f4a830d), [finite value gaps](https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151), [literal boundary subspace](https://github.com/eliottcassidy2000/math/commit/731b1f75b71ae0d398f06a2d234db88d76788871): preserve both endpoint masks and the explicit altered physical positions. Next test: smallest edit support achieving the local row-171 nonbinary cell; the exact 28-edit bank is a verified upper bound, not an optimization claim.
