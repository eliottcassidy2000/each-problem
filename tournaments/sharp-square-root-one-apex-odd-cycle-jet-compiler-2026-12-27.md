# Sharp square-root length for fixed odd-cycle jets in one-apex tournaments

For every M>=2 and fixed R>=1, prescribe arbitrary residues of (c_3,c_5,...,c_(2R+1)) modulo M. There is a strong one-apex tournament on one apex plus a transitive base of
n = 2 ceil(sqrt(M-1)) + O_R(M^(1/3))
vertices in the apex word (the O term is O(1) if R=1). The **same n** works for every prescribed list. The worst-case minimum word length is (2+o(1))sqrt(M), sharp including the leading constant. This replaces a word-length polynomial in M from affine-register inverses by a direct reflected Prouhet gadget. It is not a proof of exact Hamilton-count coverage or exact positive cycle counts.

## 1. Literal pair polynomial

Orient the base by its linear order, with b_i=1 indicating apex -> i and b_i=0 indicating i -> apex. If the word starts 1 and ends 0, every base site is reachable from the apex via the first site, and every site reaches the apex via the last; thus the tournament is strong.

Let
S_w(z)=Σ_(i<j) b_i(1-b_j) z^(j-i-1).
Every directed cycle uses the apex, with a path through an increasing base subset. Consequently c_l=[u^(l-3)]S_w(1+u) for l>=3, by choosing the intermediate l-3 sites between its marked endpoints. In particular c_3 is the 1-before-0 inversion count.

Let P_w(z)=Σ_i b_i z^i be the ones polynomial of a word of length B, and define Q_w(z)=Σ_(i<j) b_i b_j z^(j-i-1). Then
S_w(z)=Σ_i b_i (z^(B-i-1)-1)/(z-1) - Q_w(z).
For concatenation AB, the crossing term is reverse-ones(A) times forward-zeros(B), with powers anchored at the seam. These formulas have integral coefficients.

## 2. A mixed-moment gadget whose first affected raw cycle coefficient is a positive integer

Choose k odd and positive, and positive superincreasing steps d_0,...,d_(k-1). Put B=1+Σd_i. In one length-B bit pattern E place ones at the even-cardinality subset sums of the steps, and in O at the odd-cardinality sums. All subset sums are distinct, and the two patterns have exactly 2^(k-1) ones. Their ones-polynomial difference is
P_E(z)-P_O(z)=Π_i(1-z^d_i).
Since k is odd, complementing the subset sends E to O and reflects its sum about B-1. Thus Q_E=Q_O exactly (same multiset of unordered pair distances). The linear term consequently gives
S_E(z)-S_O(z) = z^(B-1) Π_i(1-z^(-d_i))/(z-1).
This quotient has its first nonzero Taylor coefficient at u^(k-1), exactly Π_i d_i, positive.

Crucially, insert either pattern into *arbitrary identical left and right contexts*. The two crossing terms involving the changed block have differences divisible by u^k: its forward and reverse ones/zeros differences all vanish to order k, and lengths are unchanged. Pairs crossing both outside regions do not change. Thus toggling O to E preserves every S coefficient below degree k-1 and increases its coefficient at k-1 by the same Π_i d_i, independent of other choices. Since k is odd, this is the target raw odd-cycle count c_(k+2), including every modulus, not just odd primes. This is a literal pair-count mechanism, not a conjectural reset relation in an affine register.

## 3. Fixed layout and radix multiplication

For each odd k=3,5,...,2R-1, choose b=2 and b=3 gadget families with d_i=s b^i. Each is superincreasing. Its length is 1+s*(b^k-1)/(b-1), and its target increment is C_b s^k, where C_b=b^binom(k,2). The two C_b are coprime.

Choose radix B_k=2^k. For each j>=0 with B_k^j<=M-1, preallocate B_k-1 copies of that gadget with s=2^j, for each b (one can truncate the copy count to min(B_k-1,floor((M-1)/B_k^j))). Initially all gadgets are O. For each coefficient, take its needed modular correction Delta after the preceding coefficients have been fixed. Bezout gives nonnegative residues a_2,a_3 in [0,M-1] with C_2 a_2+C_3 a_3=Delta mod M. Write each a_b in radix B_k. At digit j toggle exactly that digit's number of copies in family (b,2^j). The target increment is exactly C_2 a_2+C_3 a_3, independent of what happens in other gadgets; lower cycle-count coefficients are untouched. Process increasing k.

For a fixed k, total preallocated length is
O_k( Σ_(0<=j<=log_(2^k)(M-1)) (1+2^j) ) = O_k(M^(1/k)).
No modulus-dependent inverse words or commutators are needed. Pure powers of 3 can be replaced by any fixed odd superincreasing sequence, for smaller constants; the leading product is odd, hence coprime to the first family's power of 2.

## 4. The first coefficient is cheaper via a rectangle

For c_3 use an initial block with A ones and B zeros, A=B=ceil(sqrt(M-1)), fixed counts and length. The inversion count of this block ranges over every integer between 0 and AB. For t=q B+r with 0<=r<B and q<A use
1^q 0^(B-r) 1 0^r 1^(A-q-1);
for t=AB use 1^A 0^B. Crossing inversion counts with all outside gadgets depend only on their counts of ones and zeros, which are fixed. Thus first select this block to get the desired triangle residue, and the higher-k toggles do not change it. Surround the completed word with permanent 1 and 0 for strong connectivity, accounting for their contributions in the baseline.

Total word length is 2ceil(sqrt(M-1))+2+Σ_(odd k=3..2R-1) O_k(M^(1/k)), which is 2sqrt(M)+O_R(M^(1/3)). It is fixed before choosing targets. Conversely, prescribing c_3=M-1 forces the actual number of triangles at least M-1. Any one-apex n-bit word has at most floor(n^2/4) 1-before-0 pairs. Therefore n>=2sqrt(M-1). This gives the sharp worst-case leading constant 2 for every fixed R. In particular the resulting H is at most 2^n-1 by the odd-cycle packing identity (each cycle uses apex and an even nonempty base subset), hence H is exp(O_R(sqrt(M))), but higher cycle counts and H are not otherwise controlled as exact integers.

## 5. Reproducible modular replay

The following JS uses modular prefix Pascal rows, not a cycle enumeration. Five independently prescribed deterministic target lists per modulus passed. The table records the unoptimized fixed-layout word length (pure power-of-three gadgets, capped last digit copies); constants are deliberately simple.

| M | number of prescribed odd counts | tests | word length |
|---:|---:|---:|---:|
| 2 | 4 | 5 | 1402 |
| 3 | 4 | 5 | 2802 |
| 4 | 4 | 5 | 4200 |
| 5 | 4 | 5 | 5598 |
| 6 | 4 | 5 | 6998 |
| 8 | 4 | 5 | 9794 |
| 9 | 4 | 5 | 11212 |
| 16 | 4 | 5 | 20846 |
| 25 | 4 | 5 | 33316 |
| 32 | 4 | 5 | 42950 |
| 37 | 4 | 5 | 49408 |
| 64 | 4 | 5 | 82532 |
| 101 | 3 | 5 | 6244 |
| 257 | 3 | 5 | 8032 |
| 999 | 3 | 5 | 15510 |
| 1024 | 3 | 5 | 15510 |
| 4096 | 3 | 5 | 18376 |
| 10000 | 3 | 5 | 22752 |

```js
function eg(a,b){if(!b)return [a,1n,0n];let [g,x,y]=eg(b,a%b);return[g,y,x-a/b*y]}
function mod(a,m){return(a%m+m)%m}
function bank(k,b,s,even){let d=Array.from({length:k},(_,i)=>s*b**i),L=1+d.reduce((a,b)=>a+b,0),w=Array(L).fill(0);for(let mask=0;mask<2**k;mask++){let x=0,p=0;for(let i=0;i<k;i++)if(mask>>i&1){x+=d[i];p^=1}if(p===(even?0:1))w[x]=1}return w;}
function observe(w,kmax,M){let a=Array(kmax).fill(0),s=Array(kmax).fill(0);for(let bit of w){if(!bit){for(let e=0;e<kmax;e++)s[e]=(s[e]+a[e])%M;}
for(let e=kmax-1;e>0;e--)a[e]=(a[e]+a[e-1])%M;if(bit)a[0]=(a[0]+1)%M;}return s}
function inversion(A,B,t){let q=Math.floor(t/B),r=t%B;if(q===A)return Array(A).fill(1).concat(Array(B).fill(0));return Array(q).fill(1).concat(Array(B-r).fill(0),[1],Array(r).fill(0),Array(A-q-1).fill(1))}
function compile(M,targets){if(M===1)return[1,0];let A=Math.ceil(Math.sqrt(M-1)), parts=[[1],inversion(A,A,0)],address={};for(let h=1;h<targets.length;h++){let k=2*h+1,B=2**k;address[k]={};for(let b of [2,3]){address[k][b]=[];for(let s=1,p=1;p<=M-1;s*=2,p*=B){let N=Math.min(B-1,Math.floor((M-1)/p)), ids=[];for(let j=0;j<N;j++){ids.push(parts.length);parts.push(bank(k,b,s,false))}address[k][b].push({s,p,ids})}}}
parts.push([0]);let cur=()=>observe(parts.flat(),2*targets.length-1,M);
let t=(targets[0]-cur()[0]+M)%M;parts[1]=inversion(A,A,t);
for(let h=1;h<targets.length;h++){let k=2*h+1, m=BigInt(M), delta=BigInt((targets[h]-cur()[k-1]+M)%M),a=2n**BigInt(k*(k-1)/2),b=3n**BigInt(k*(k-1)/2),[,x,y]=eg(a,b);for(let [base,c] of [[2,mod(x*delta,m)],[3,mod(y*delta,m)]])for(let {s,p,ids} of address[k][base]){let digit=Number(c/BigInt(p)%BigInt(2**k));for(let j=0;j<digit;j++)parts[ids[j]]=bank(k,base,s,true)}}
return parts.flat()}
for(let M of [2,3,4,5,6,8,9,16,25,32,37,64,101,257,999,1024,4096,10000]){
 let R=M<100?4:3;
 for(let i=0;i<5;i++){
  let t=Array.from({length:R},(_,j)=>(i*i*17+j*j*43+j*i*29+M-1)%M);
  let w=compile(M,t),o=observe(w,2*R-1,M);
  if(t.some((a,j)=>a!==o[2*j]))throw Error(JSON.stringify({M,t,o}));
 }
}
```

Archive connections: [sharp Prouhet degree-six library](https://github.com/eliottcassidy2000/math/commit/0cdc29c3e3b06a8f876fb772877cd33d87f39439) and [finite-radix erasure marks](https://github.com/eliottcassidy2000/math/commit/41401d64c05c2b5396f2d3d71da604354c464258) isolate moments via equal subsets; here O/E reflection is the extra exact feature cancelling *every* internal pair distance. The [one-apex flip and phase classification](https://github.com/eliottcassidy2000/math/commit/70ee3bdd29a30f1f250bddb15e61a904b4292a36) and [span-3 adaptive cone barrier](https://github.com/eliottcassidy2000/math/commit/7ea0ce88d584982625801db9e3ea2febce451c7) keep the literal endpoint map. The [carrier checksum](https://github.com/eliottcassidy2000/math/commit/8088487e2294ee93048b673a45f455528784422f) remains a separate exact H problem: steering finitely many raw cycle counts modulo M does not rule out arbitrary uncontrolled higher counts.
