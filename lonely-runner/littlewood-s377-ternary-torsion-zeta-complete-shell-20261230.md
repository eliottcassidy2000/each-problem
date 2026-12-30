# S377: complete order-three shell via a signed ternary zeta transform

Archived [S377](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L59807-L59817) tested the order-three shell at n=15 through a few sparse supports. It did not finish the normalized shell. We now certify every one of 3^13=1,594,323 normalized vectors without testing all their candidate cells individually.

## All-order one-defect formula

Let b_i(alpha)=floor(n{i alpha}); the base scalar vector m i mod n blocks a cell (s,alpha) at coordinate i iff (b_i(alpha)+smi) mod n belongs to {0,n-1}. On translating alpha by sm/n, each alpha partition is permuted. Thus scalar m can be normalized to zero, without altering counts or interval widths. Write U_i for the number of alpha cells with precisely coordinate i blocked. If a nonzero defect delta mod n is inserted at i, only those unique-blocker cells can become uncovered. For either original blocked residue the shift exceptions are s delta=0 and s delta=+/-1 mod n. With g=gcd(delta,n), the first has g solutions and the second has one iff g=1. Consequently the exact uncovered count is

    U_i [n - g - 1_(g=1)].

The same formula holds for Lebesgue mass if U_i is replaced by the sum of the widths of its unique-blocker cells and the shift is measured by counting, or by uniform shift probability after division by n. This explains the composite torsion preference without product-sum numerology. A maximizing gcd is the largest proper divisor of n, with a tie between unit and order-two defects at n=4. The formula does not decide the coordinate minimizing U_i.

## Ternary fibers

Suppose n=3q, q>1, and set the defect at i to q v_i with v_i in {0,1,2}. Normalize v_1=0. The shifts s=0 mod 3 always block (the original scalar ramp). Each of the other two phases occurs q times.

For each alpha cell define A={i:b_i=0 or n-1}, and E_z consisting of non-A sites where the unique solution of b_i+q z=0 or -1 mod n is z in {1,2}. Such a solution exists exactly if q divides b_i or b_i+1. The two targets cannot coincide mod q because q>1. All other sites are spectators. If 1 belongs to A the cell can never be uncovered with our normalization.

At shift s=1 mod3 the indicator of an uncovered cell is

    product_{i in A} (X_i+Y_i)
    product_{i in E_1} (1-X_i)
    product_{i in E_2} (1-Y_i),

where X_i=1[v_i=1], Y_i=1[v_i=2]; coordinate 1 has both indicators zero. At shift s=2 interchange X and Y throughout. More geometrically, after A is contained in the defect support, the two nonzero phases are blocked by the distinct nonzero labels z/v_i seen on E. If that label set has size h then this alpha cell contributes q(2-h) misses. This is a signed hypergraph monochromaticity problem, not an independent count of modular defects.

The sum F of the shift-one polynomials over alpha cells is multiaffine with just three monomial choices per coordinate (1,X_i,Y_i). Encode by ternary digits and expand into a single coefficient array. A zeta pass along digit i adds the coefficient with digit zero to both digit-one and digit-two entries. The result is exactly F(v) at every ternary assignment (proof: each pass evaluates one variable; tensor products commute). Therefore miss(v)=q(F(v)+F(-v)). This reduces the exhaustive shell from roughly 23 billion cell/shift reads to construction of sparse monomials and O(k 3^k) additions. The inverse transform subtracts instead of adds, so the array has no information loss at the chart level.

## Complete n=15 result

Across all nonanchor support sizes 0 through 13, the minimum uncovered counts are

    0, 120, 220, 280, 290, 300, 300, 260, 240, 250, 280, 230, 280, 400.

Their multiplicities are respectively

    1, 4, 4, 10, 4, 4, 2, 2, 2, 2, 2, 2, 2, 2.

Only the zero vector blocks the full array in this normalized shell. The first four sparse minima agree with S377/S375. The later supports are not monotone: support 11 drops to 230, below support 3, but still above the one-defect moat. The fundamental singleton profile U_i is (64,32,36,28,36,12,26,48,56,20,62,16,42,12), so coordinates 6 and 14 are exactly the two minima, with either nonzero order-three sign giving 120. We do not infer a theorem for unrestricted n=15 residues or LRC.

## Exact runnable replay (JavaScript)

```javascript
let n=15,q=5,k=13,N=3**k;
function gcd(a,b){while(b)[a,b]=[b,a%b];return a}
let breaks=new Map();
for(let i=1;i<n;i++)for(let a=0;a<=i*n;a++){
  let g=gcd(a,i*n),x=a/g,y=i*n/g;breaks.set(x+"/"+y,[x,y])
}
let pts=[...breaks.values()].sort((a,b)=>a[0]*b[1]-a[1]*b[0]);
let st=[],U=Array(n-1).fill(0),coeff=new Int32Array(N),terms=0;
let p3=Array.from({length:k},(_,i)=>3**i);
for(let h=1;h<pts.length;h++){
  let [a,b]=pts[h-1],[c,d]=pts[h],num=a*d+b*c,den=2*b*d,A=[],E=[];
  for(let i=1;i<n;i++){
    let r=Math.floor(n*i*num/den)%n;
    if(r===0||r===n-1)A.push(i);
    else if(r%q===0)E.push([i,(3-r/q)%3]);
    else if((r+1)%q===0)E.push([i,(3-(r+1)/q)%3])
  }
  if(!A.length)throw Error("scalar");
  if(A.length===1)U[A[0]-1]++;
  if(A.includes(1))continue;
  E=E.filter(x=>x[0]>1);st.push([A,E]);
  let factors=[...A.map(i=>[p3[i-2],2*p3[i-2],1]),...E.map(([i,z])=>[0,z*p3[i-2],-1])];
  let rec=(j,idx,w)=>{
    if(j===factors.length){coeff[idx]+=w;terms++;return}
    let [x,y,z]=factors[j];rec(j+1,idx+x,w);rec(j+1,idx+y,w*z)
  };rec(0,0,1)
}
for(let s of p3)for(let b=0;b<N;b+=3*s)for(let j=0;j<s;j++){
  let a=b+j;coeff[a+s]+=coeff[a];coeff[a+2*s]+=coeff[a]
}
let support=new Uint8Array(N),neg=new Int32Array(N),
  min=Array(k+1).fill(Infinity),counts=Array(k+1).fill(0),examples=Array(k+1).fill(0),checks=0;
for(let x=0;x<N;x++){
  let d=x%3,y=Math.floor(x/3);
  if(x){support[x]=support[y]+ +(d!==0);neg[x]=3*neg[y]+(d?3-d:0)}
  let e=5*(coeff[x]+coeff[neg[x]]),t=support[x];
  if(e<min[t]){min[t]=e;counts[t]=1;examples[t]=x}
  else if(e===min[t])counts[t]++;
  if(x%7919===0||x===N-1){
    let y=x,word=[0,0];for(let i=0;i<k;i++){word.push(y%3);y=Math.floor(y/3)}
    let v=0;for(let [A,E] of st)if(A.every(i=>word[i])){
      let mask=0;for(let [i,z] of E)if(word[i])mask|=1<<(word[i]===z?1:2);
      v+=5*(2- +!!(mask&2)- +!!(mask&4))
    }
    if(v!==e)throw Error(x+" "+v+" "+e);checks++
  }
}
console.log({st:st.length,U,terms,N,min,counts,examples,checks})
```

832 active alpha stencils; 96,416 signed monomial occurrences; 1,594,323 assignments; 203 independent direct signed-label controls. Exact integer products in the break calculation are below 2^53. Expansion and intermediate zeta entries are bounded by the total absolute monomial occurrence count 96,416. The direct controls test the chart formula; the proof derives it from the literal residues.
