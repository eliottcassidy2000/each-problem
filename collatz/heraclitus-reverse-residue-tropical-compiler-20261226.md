# Reverse-residue tropical compiler for the joint Collatz rival sieve

Status: exact finite compression and necessary-condition refinement for the least counterexample, not a Collatz proof.

## Source and theorem

This extends the joint dyadic/ternary sieve in [329df945](https://github.com/eliottcassidy2000/each-problem/commit/329df9458bc91f23ec09400a42172d66d716ea81), together with Hadamard's request for the same address after a further entrance constraint.

Use the shortcut map T(x)=x/2 for even x, (3x+1)/2 for odd x. For a word of g successive inverse odd blocks, with total binary length L and offset D, its predecessor is (2^L y-D)/3^g. The exact domain is y congruent to D*2^(-L) mod 3^g. All intermediate predecessors are positive odd integers for positive integer y in the domain, because a positive integral inverse block (2^k y-1)/3, k>=1, is odd and at least one.

For each g and residue r modulo 3^g store the lexicographic optimum (minimum L, maximum D among words of that L), with L<=M. Denote the bank B_g. Set B_0(0)=(0,0). From B_(g-1)(r)=(l,c), for each 1<=k<=M-l, the new state and cost are

    R = (3r+1) 2^(-k) mod 3^g,
    L = l+k,
    D = 2^l+3c.

Take the lexicographic optimum at R. This is exact, not merely a heuristic shortest-word selection. The first (nearest to y) inverse block is (2^k y-1)/3; its result must lie in r mod 3^(g-1). Composition gives the stated affine numerator. For fixed r,k the new residue does not depend on which word attains the suffix. A shorter suffix always gives a shorter total length; at equal lengths larger c always gives larger D. Thus discarding nonoptimal suffixes cannot lose an optimum upon *prepending* a block. Induction proves the bank equality. Appending instead would require a finer residue register and is not justified by this argument.

For a forward prefix (j,h,C), y=(3^h x+C)/2^j. A rival with g inverse odd blocks and minimum L has smaller asymptotic slope iff 2^L 3^h < 2^j 3^g. This is the exact existential strict-slope test: no longer word in that same residue can improve slope. At minimum L, maximum D gives the strongest intercept. The explicit bound for strict decrease is x > (2^L C-2^j D)/(2^j 3^g-2^L 3^h). This does not assert finite-height domination by shortest words at all x, but suffices above the maximum of these bounds. If g<=h the modular condition is constant along the forward prefix; if g>h its remaining condition is x congruent to (2^j r-C)/3^h mod 3^(g-h), after checking divisibility by 3^h. Carry a bitset of forbidden residues mod 3^B from the root through every actual forward prefix. Only forward prefixes with 3^h >= 2^j are retained; negative-slope prefixes exclude a sufficiently large least counterexample by descent. The separate negative-slope height bound in the predecessor note must still be applied. No independence of slices is assumed.

## Exact replay

Brute enumeration through L=17: agree on all 36,402 nonempty residue states, including the largest D at ties. The recursive generator examines 131,071 words; the DP examines 41,109 state transitions. Including the zero state, the DP has 246,912 states at L=20, 889,180 at L=22, 3,213,595 at L=24 and 11,650,326 at L=26. The latter takes 12,900,835 transitions rather than 134,217,727 raw nonempty words.

| forward depth | ternary precision exponent | forward prefixes at final depth | baseline addresses | final survivors | rival height cutoff |
|---:|---:|---:|---:|---:|---:|
|16|4|2114|171234|58609|18|
|24|0|286581|286581|172868|28|
|20|4|27328|2213568|682366|20|

At depth 20, 15,870 dyadic words remain, with three different masks. 15,822 exclude residue 60 in addition to the 37 root exclusions; 46 exclude both 0 and 60; 2 exclude neither. These counts give 15,822*43 + 46*42 + 2*44 = 682,366. The rival height cutoff is distinct from the initial descent cutoff. No assertion about actual counterexample density or global convergence follows.

## Three archive translations

* [November two-edge transport audit](https://github.com/eliottcassidy2000/math/blob/0a3170ab63ce5de27a8acdd1ab2b6ef81de4e953/05-knowledge/results/two_edge_transport_20261102/AUDIT.md): lexicographic peak/length pruning can reverse order on extension. Here additive length and the positive affine update for D have been checked explicitly; the proof depends on prepend orientation.
* [March S85 tropical tournament state](https://github.com/eliottcassidy2000/math/blob/0a3170ab63ce5de27a8acdd1ab2b6ef81de4e953/04-computation/tropical_quantum_23.py): the min-plus transition idea applies to a residue graph with a named affine tie-breaker instead of a Hamilton path.
* [October S64 suffix-minimum reverse valuation](https://github.com/eliottcassidy2000/math/blob/0a3170ab63ce5de27a8acdd1ab2b6ef81de4e953/05-knowledge/results/session64_lca_reverse_valuation_20261026/README.md): the exact reverse DAG with precision sidecar is analogous to our cost/offset ledger; no finite positive ray has been silently equated to a 2-adic one.

## Replay code (JavaScript; use BigInt arithmetic; M<=26 in the demonstrated runs)

```js

function inv(a,m){let [r,s,x,y]=[a,m,1n,0n];while(s){let q=r/s;[r,s]=[s,r-q*s];[x,y]=[y,x-q*y]}return (x%m+m)%m}
function dpbank(M){let pow2=Array.from({length:M+1},(_,i)=>2n**BigInt(i)),pow3=Array.from({length:M+1},(_,i)=>3n**BigInt(i)),bank=[new Map([[0,[0,0n]]])],attempts=0;
 for(let g=1;g<=M;g++){let m=pow3[g],iv=pow2.map(x=>inv(x,m)),next=new Map;for(let [r,[l,c]]of bank[g-1]){let D=pow2[l]+3n*c,head=3n*BigInt(r)+1n;for(let k=1;k<=M-l;k++){let L=l+k,R=Number(head*iv[k]%m),old=next.get(R);if(!old||L<old[0]||(L===old[0]&&D>old[1]))next.set(R,[L,D]);attempts++}}bank.push(next)}
 return {bank,attempts}}
function joint(M,B){let extra=0;while(2n**BigInt(extra+1)<3n**BigInt(B))extra++;let Max=M+extra+1,p2=Array.from({length:Max+1},(_,i)=>2n**BigInt(i)),p3=Array.from({length:Max+1},(_,i)=>3n**BigInt(i)),iv=p3.map((p,g)=>p2.map(x=>g?inv(x,p):0n));let d=dpbank(Max-1),bank=d.bank,nodes=d.attempts;
 let Q=Number(p3[B]),all=(1n<<BigInt(Q))-1n,mask=Array.from({length:B+1},(_,h)=>Array.from({length:Number(p3[h])},(_,r)=>{let m=0n;for(let i=r;i<Q;i+=Number(p3[h]))m|=1n<<BigInt(i);return m}));let base=Array(M+1).fill(0),joint=Array(M+1).fill(0),dy=Array(M+1).fill(0),full=Array(M+1).fill(0);
 let hist=new Map(),maxx=1n;
 function filter(j,h,C,forb){if(forb===all)return all;for(let g=1;g<=h+B&&g<Max;g++){let v=C*iv[Math.min(g,h)][j]%p3[Math.min(g,h)];let m=p3[g],step=p3[Math.min(g,h)];for(let r=v;r<m;r+=step){let old=bank[g].get(Number(r));if(!old)continue;let [L,V]=old;let den=p2[j]*p3[g]-p2[L]*p3[h];if(den<=0)continue;let t=p2[L]*C-p2[j]*V;if(t>=0&&t/den+1n>maxx)maxx=t/den+1n;if(g<=h)return all;
 let d=p3[g-h],z=((p2[j]*r-C)/p3[h]%d+d)%d;forb|=mask[g-h][Number(z)];if(forb===all)return forb;}}return forb}
 function pop(a){let k=0;while(a){a&=a-1n;k++}return k}
 function walk(j,h,C,forb){base[j]++;forb=filter(j,h,C,forb);let rem=Q-pop(forb);joint[j]+=rem;if(rem)dy[j]++;if(rem===Q)full[j]++;if(j===M){if(rem)hist.set(String(forb),(hist.get(String(forb))||0)+1);return;}for(let b of [0,1]){let J=j+1,H=h+b,D=b?3n*C+p2[j]:C;if(p3[H]>=p2[J])walk(J,H,D,forb)}}
 walk(0,0,0n,0n);return {M,B,Max,nodes,base,joint,dy,full,maxx:String(maxx),hist:[...hist],Q,rootmask:pop(filter(0,0,0n,0n)),firstmask:pop(filter(1,1,1n,filter(0,0,0n,0n)))}}

function brutebank(M){let pow2=Array.from({length:M+1},(_,i)=>2n**BigInt(i)),pow3=Array.from({length:M+1},(_,i)=>3n**BigInt(i)),iv=pow3.map((p,g)=>pow2.map(x=>g?inv(x,p):0n)),bank=pow3.map(()=>new Map),nodes=0;
 function rev(g,L,C){if(g>0){let r=Number(C*iv[g][L]%pow3[g]),old=bank[g].get(r);if(!old||L<old[0]||(L===old[0]&&C>old[1]))bank[g].set(r,[L,C]);nodes++}for(let k=1;L+k<=M;k++)rev(g+1,L+k,pow2[k]*C+pow3[g])}
 rev(0,0,0n);return{bank,nodes}}

let a=dpbank(17),b=brutebank(17),checks=0;
for(let g=1;g<=17;g++){
 if(a.bank[g].size!==b.bank[g].size)throw Error("size");
 for(let [r,[l,c]]of a.bank[g]){
  let v=b.bank[g].get(r);
  if(!v||v[0]!==l||v[1]!==c)throw Error("value");
  checks++;
 }
}
console.log({checks,dp:a.attempts,brute:b.nodes});
for(let [M,B]of [[16,4],[24,0],[20,4]])console.log(joint(M,B));
```

Next: strengthen the true minimum-height rival compiler by keeping the lower envelope at finite y, or replace high-g map storage by a streamed residue frontier. An exact finite-height envelope would need more than the minimum-length state.
