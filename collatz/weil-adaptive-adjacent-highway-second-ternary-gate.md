# Adaptive adjacent highway: exact two-step ternary gate

This is a direct extension to the [519-chart first-expanding adjacent return bank](https://github.com/eliottcassidy2000/each-problem/commit/0c67b7171248143f4653f7a82daae049b9400bb9) and the [one-step 22 to 12 shear ladder](https://github.com/eliottcassidy2000/each-problem/commit/74bae994d6c563c6fe9eda44ccc4660556689801). The fixed-length bank's [extra ternary digit](https://github.com/eliottcassidy2000/each-problem/commit/66873635faa372cfcd5ecff764abb9164ffcf740) alone no longer identifies one predecessor. This computes the next exact stage, not an asymptotic statement.

**Result.** The maximum number of distinct two-block named predecessors is 25 without a prior-output mark and 14 when the source is itself 1 mod 3. More importantly the maximum number of distinct *last* branches that have such a two-step predecessor is 3 raw and **2 gated**. The one-step 22/12 maximum at endpoint 690092746 has no two-step predecessors at all. These are maxima over all positive integer endpoints, not over a height-limited scan. All witnesses below are positive literal starts.

## Composition and trie
For two branches f,g, write (N_i,A_i,r_i,b_i)=(2^h_i,3^k_i,r_i,b_i). The first output A_f t+b_f must have remainder r_g mod N_g. Thus
```
t0 = (r_g-b_f) A_f^(-1) mod N_g
R = r_f+N_f*t0,   N=N_f*N_g
B = b_g+A_g*((A_f*t0+b_f-r_g)/N_g),  A=A_f*A_g.
```
On this word the initial integer is N u+R, endpoint A u+B. Direct composition of all 519^2=269361 ordered words yields 0<=R<N and 0<=B<A (the latter is checked, not assumed for arbitrary banks). Thus raw endpoints are B mod A. If the input follows any previous macro-return, its residue is 1 mod3, so require u=c=(1-R)N^(-1) mod3. The gated end is B+cA mod3A.

The exponent k_f+k_g varies. For a set of nested ternary classes, a named endpoint y inherits every class on its trie path. Every maximum occurs at some stored leaf or node, since a path with no further stored node cannot raise the count. Thus for every stored (k,b), query b mod 3^j at all j<=k. Sum multiplicities for full word count, or take the union of final branch labels for the immediate-branch maximum. Forward first-return is deterministic, so different two-letter words giving the same endpoint have distinct initial positive integers whenever all inverses are positive. The congruence bound may include negative integers at a small representative, but can be attained by adding a positive multiple of the common modulus. The following listed small representatives already attain the bounds positively.

## Exact result table
```
scope             distinct nodes   max two-step starts   max surviving last branches
raw               201358           25                    3
gated             261043           14                    2
```
Raw max example y=815639915769040: h=12 predecessor 509199983994814 has 3 ancestors, h=22 predecessor 715254847202590 has 22. Gated max y=2668660104620881: h=12 predecessor 1666031365420990 has 2 gated ancestors, h=22 predecessor 2340214153897246 has 12. Raw three-branch witness y=1509293549014, lengths 12,15,22 with 2,1,1 predecessors respectively; only lengths12,22 pass the two-step gate. Gated two-branch witness y=682140814, lengths11,14 each with one gated ancestor. At y=690092746, 22 raw and 12 gated first predecessors, **zero** with their own first-return predecessor. Literal reverse computations independently verify all five witnesses.

For any infinite positive orbit started on the bank, after two steps every endpoint has at most two possible immediate ancestors that are themselves in the image of a gated block. A depth-d backward bank consequently has at most 14*2^(d-2) gated ancestry words for d>=2 (using the two-step bound at each internal node that still has at least two remaining steps; alternatively use 12*2^(d-1) if only a one-step root bound is retained). Indeed, at depth d>=3 the two-step bound 14 applies at the deepest pair; the top d-2 choices are each at most two because at least two steps remain. This gives the stated bound. This is a reverse branching bound, not a forward survivor or emptiness theorem; exponential upper bounds remain compatible with a nonempty infinite orbit.

## Standalone replay (JS)
```js
const N=2**22,P3=Array.from({length:40},(_,i)=>3n**BigInt(i)),seen=new Map();
for(let r=0;r<N;r++){
 let x=r,y=r+1,k=0,l=0;
 for(let h=1;h<=22;h++){
  if(x%2){x=(3*x+1)/2;k++}else x/=2;
  if(y%2){y=(3*y+1)/2;l++}else y/=2;
  if(k===l&&Math.abs(x-y)===1&&P3[k]>BigInt(2**h)){
   let m=2**h,s=r%m,key=h+":"+s;
   if(!seen.has(key))seen.set(key,{h,k,r:BigInt(s),b:BigInt(Math.min(x,y))-BigInt(Math.floor(r/m))*P3[k],N:BigInt(m),A:P3[k]});
   break;
  }
 }
}
const bank=[...seen.values()].sort((a,b)=>a.h-b.h||Number(a.r-b.r));
if(bank.length!==519)throw Error("bank");
const mod=(a,m)=>(a%m+m)%m;
function inv(a,m){let [x,y,u,v]=[a,m,1n,0n];while(y){let q=x/y;[x,y]=[y,x-q*y];[u,v]=[v,u-q*v]}return mod(u,m)}
let maps=[Array.from({length:40},()=>new Map()),Array.from({length:40},()=>new Map())],cache=new Map();
function add(g,k,b,i){let x=maps[g][k].get(b);if(!x){x=[];maps[g][k].set(b,x)}x.push(i)}
for(let f of bank)for(let j=0;j<bank.length;j++){
 let g=bank[j],key=f.k+":"+g.h,z=cache.get(key);
 if(z===undefined){z=inv(f.A,g.N);cache.set(key,z)}
 let t=mod((g.r-f.b)*z,g.N),r=f.r+f.N*t,b=g.b+g.A*((f.A*t+f.b-g.r)/g.N),N=f.N*g.N,A=f.A*g.A,k=f.k+g.k;
 if(b<0n||b>=A||r<0n||r>=N)throw Error("range");
 add(0,k,b,j);add(1,k+1,b+A*mod((1n-r)*inv(N%3n,3n),3n),j);
}
for(let g=0;g<2;g++){
 let nodes=0,max=0,last=0;
 for(let k=0;k<40;k++)for(let [b] of maps[g][k]){
  nodes++;let all=[];
  for(let h=0;h<=k;h++){let a=maps[g][h].get(b%P3[h]);if(a)all.push(...a)}
  max=Math.max(max,all.length);last=Math.max(last,new Set(all).size);
 }
 console.log(nodes,max,last);
}
```
Three archive lenses: [tree-graded prime-power resonance](https://github.com/eliottcassidy2000/math/commit/f79ab51147cb254f8573c5cacc458c3c1067dea1), [two-block endpoint residual](https://github.com/eliottcassidy2000/math/commit/3a1bd8bbbc7ee06dcf32259d100ee00eda2049fe), [finite value gaps beyond residues](https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151). The asynchronous shear is the peer's explanation for the raw one-layer overcount; the second gate removes almost all competing terminal labels without identifying equal physical states.

## Remaining double labels: exact affine classification

Concurrent independent results: Euler reported the same 25/14 count and Abel independently proved the 3/2 last-label ceiling [here](https://github.com/eliottcassidy2000/each-problem/commit/03c644c660fea058a4ed1550718b9e54d61e4ddb), including a three-block double witness. The following additional classification answers the residual shear question.

In the gated two-block trie, 4551 stored nodes inherit two different last labels; identifying their unordered pairs gives exactly 271 distinct last-label pairs. Order them by h (these pairs all have distinct h), denoting shorter and longer predecessors x_s,x_l. Each is of the form
```
x_l+c = (2^(h_l-h_s)/3^(k_l-k_s)) (x_s+c).
```
This follows by eliminating y between the two inverse affine maps. The *whole 271-pair bank* has exactly 17 triples (delta h,delta k,c), with multiplicities:
```
1,1,2         153
3,2,11         79
10,6,-1474/295   2
11,7,10967/139   2
10,6,-1426/295   2
8,4,-166/175     2
8,4,-22/25       2
8,5,-895/13     10
10,6,-3661/295   2
7,3,-56/101      2
8,4,-397/175     2
6,3,26/37        3
6,2,-16/55       2
1,0,2            2
7,3,-50/101      2
5,2,22/23        3
8,5,-166/13      1
```
In particular 232/271 are exactly the two shears with shift 2 and shift 11 (ratios 2/3 and 8/9). Every pair includes at least one reflected branch. The counts concern distinct label pairs, not endpoint density or disjoint trajectories. The residual 39 pairs must not be folded into the two main shears.

Replay extension: at each gated node, take distinct last labels by the existing ancestor loop; whenever size is two add their sorted indices to a set. For each distinct pair f,g with shorter f, set num=N_g A_f, den=N_f A_g, B=r_g den-r_f num+N_f N_g(b_f-b_g); reduce c=B/(num-den) using integer gcd, and histogram (h_g-h_f,k_g-k_f,c). All arithmetic is integral until the final rational display. The 271 pairs and 17 types follow by this exhaustive finite trie, with the same all-endpoints argument as above.
