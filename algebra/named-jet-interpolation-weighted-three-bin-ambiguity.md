# Named polynomial jets: exact weighted ambiguity threshold with indivisible sites

Pure finite algebra and combinatorial optimization. Inspired only by the distinction between named redundancy thresholds and counted observations in the current source-reading rotation; no application to a security protocol, system, secret, or attack is made.

Let K be any field, a_i distinct named points, m_i positive integer multiplicities, c_i positive site weights. Read the jets of a polynomial f of degree at most d: at site i the first m_i Hasse coefficients of f(a_i+u). A site error costs c_i, regardless of which coefficients at that site differ. Let R be the set of sites actually read (arbitrary erasures outside R). Write w(S)=Σ_{i∈S}c_i, μ(S)=Σ_{i∈S}m_i.

## Exact minimum weighted distance

For any two distinct polynomials f,g, agreement at A means f−g is divisible by ∏_{i∈A}(x−a_i)^{m_i}, so μ(A)≤d. Conversely when μ(A)≤d this product itself is a nonzero polynomial of degree≤d, agrees with zero at all sites A, and has nonzero value at every other site. Thus every admissible agreement set can occur literally and the minimum distance on R is
`
w(R)−max_{A⊆R:μ(A)≤d} w(A).
`
The formula includes zero distance if the evaluated jets do not uniquely index the polynomials (μ(R)≤d).

## Exact ambiguous received data threshold

For a set S define the indivisible balanced partition price
`
b(S)=min_{U⊆S} max[w(U),w(S\U)].
`
The smallest error budget B for which some received data admit **two distinct** degree≤d polynomial explanations on R is exactly
`
B*=min_{A⊆R:μ(A)≤d} b(R\A).
`

Proof: for any pair of explanations agreeing with received data except on respective cost≤B sets, every disagreement site must be wrong for at least one explanation. Assign each disagreement to one explanation on which the site is wrong; if wrong for both, choose arbitrarily. This gives a partition with both costs≤B. The agreement set A obeys μ(A)≤d, so B≥B*. Conversely choose a minimizing A and balanced partition, take f=0 and g=∏_{i∈A}(x−a_i)^{m_i}. At each disagreement site report one of their jets according to the partition; on agreements report their common jet. The exact two error costs are the two partition weights. QED.

The ordinary sufficient rule 2B<minimum distance need not be sharp for indivisible sites. For example d=0 and costs (5,1,1), minimum distance 7, but B*=5; at B=4 the doubled budget exceeds 7 yet every constant polynomial is uniquely determined. At unit costs b(S)=ceil(|S|/2), reducing to the ordinary half-distance threshold.

If erasures may also be chosen at weighted budget E, optimize the same expression over sets of erased names with w≤E. This is an exact three-bin condition: choose disjoint erase, error-left and error-right subsets within their separate cost budgets; the remaining agreeing multiplicity must be at most d. It retains site identities rather than adding aggregate budgets. No decoder, implementation, or application is presumed; this is the abstract existential threshold for finite jets.

## Exact small census

For K=F₃, sites 0,1,2, all multiplicity triples in {1,2,3}³, weight triples in {1,2,3}³, all eight erasure sets, and d=0..3, independently enumerate all nonzero polynomial differences and their Hasse-jet supports, and compare minimum partition price with the formula. All 23,328 cases agree (including all-empty read and indistinguishable polynomials).

```js
const base=(i,k)=>Array.from({length:k},(_,j)=>Math.floor(i/3**j)%3);const sum=(mask,w)=>w.reduce((s,v,i)=>s+((mask>>i&1)?v:0),0);const bal=(mask,w)=>{let best=Infinity;for(let x=mask;;x=(x-1)&mask){best=Math.min(best,Math.max(sum(x,w),sum(mask^x,w)));if(!x)break}return best};const choose=(n,k)=>k>n?0:k===0||k===n?1:choose(n-1,k-1)+choose(n-1,k);let cases=0;for(let a=0;a<27;a++){let m=base(a,3).map(x=>x+1);for(let d=0;d<=3;d++){let support=new Set;for(let i=1;i<3**(d+1);i++){let f=base(i,d+1),mask=0;for(let j=0;j<3;j++){let nz=false;for(let h=0;h<m[j];h++){let v=0;for(let l=h;l<=d;l++)v+=f[l]*choose(l,h)*j**(l-h);if(v%3)nz=true}if(nz)mask|=1<<j}support.add(mask)}for(let b=0;b<27;b++){let c=base(b,3).map(x=>x+1);for(let e=0;e<8;e++){let R=7^e,actual=Infinity,formula=Infinity;for(let S of support)actual=Math.min(actual,bal(S&R,c));for(let A=R;;A=(A-1)&R){if(sum(A,m)<=d)formula=Math.min(formula,bal(R^A,c));if(!A)break}if(formula!==actual)throw 'mismatch';cases++}}}}console.log(cases);
```

The common language is a named support budget with algebraic vanishing multiplicity on one side and physical indivisible read cost on the other. The two need not be identified. Compare the explicitly shifted normal-form rank estimate and the archival marked-fiber constraints, without inferring any external implementation claim.
