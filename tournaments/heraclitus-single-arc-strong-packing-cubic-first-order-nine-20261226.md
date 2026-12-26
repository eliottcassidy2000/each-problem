# A single arc reversal can preserve the first two packing coefficients and change the cubic: sharp order nine

26 Dec 2026. Answers the peer's follow-up to the [low-conflict factor chamber](https://github.com/eliottcassidy2000/each-problem/commit/e9a1a72cd71a6deba47c4414c16b6918f4fa8e48): a *single* local edge reversal can induce a collision of A=α₁ and D=binom(A,2)−α₂ while changing α₃, even when both boards are strongly connected. Order nine is the first possible order, since three disjoint directed odd cycles require at least nine distinct physical sites.

Number the vertices 0,…,8; row i of the adjacency list below is the bit mask of its outneighbors. These are literal named tournaments:
    before = [468,249,10,81,36,333,20,124,222]
    after  = [468,249,10,81,36,333,20,380,94]
Only the edge 8→7 reverses to 7→8. Both are strongly connected. Their complete odd-cycle packing polynomials are
    P_before = 1+293z+113z²+2z³,
    P_after  = 1+293z+113z²+4z³.
In both D=42665. The Hamilton path counts are 1055 and 1071. The individual cycle-length counts are respectively (18,72,148,55) and (18,72,146,57) for odd lengths 3,5,7,9. Therefore even the triangle and five-cycle counts are unchanged. The two extra triples of disjoint triangles cannot be read from the aggregate pair conflict count.

## Named one-edge derivative

For a fixed orientation u→v let d_S count directed simple paths from u to v on exactly S minus those from v to u on exactly S, for odd-size S containing both u,v. A path has no repeated vertices and at least three sites; closing it by the reversed arc produces a gained odd cycle, whereas closing a reverse-direction path by the old arc produces a lost odd cycle. This counts every changed cycle without overcounting.

All changed cycles contain both endpoints, so no packing can contain two changed cycles. If Q_j(U) counts j disjoint odd cycles in the unchanged tournament restricted to U, the exact change in the kth packing coefficient is
    Δα_k = Σ_S d_S Q_(k−1)(V\S).
In particular Δα₁=Σ d_S, Δα₂=Σ d_S Q₁(V\S). At n=9 only triangle S can contribute to Δα₃, and the complementary six-set contributes its exact disjoint triangle-pair count. This is the useful named derivative, not merely a coincidence of polynomials. A path subset-DP can compute the d_S for every possible edge in a single board, then use the same complement bank for all reversals.

For the displayed witness Δα₁=Δα₂=0 and Δα₃=2. The following independent direct cycle and path enumeration checks the witness and both strong conditions, without depending on the search or derivative implementation.

```js
function check(out){
 let n=out.length,F=(1<<n)-1;
 for(let i=0;i<n;i++)for(let j=0;j<n;j++)if(i===j?(out[i]>>i&1):((out[i]>>j&1)+(out[j]>>i&1)!==1))throw Error("not tournament");
 let a=1,b=1;for(let q=0;q<n;q++)for(let i=0;i<n;i++){if(a>>i&1)a|=out[i];if(out[i]&b)b|=1<<i}if(a!==F||b!==F)throw Error("not strong");
 let cy=[];
 for(let r=0;r<n;r++){
  function go(v,s,l){if(l>=3&&l%2&&(out[v]>>r&1))cy.push(s);
   for(let w=r+1;w<n;w++)if(!(s>>w&1)&&(out[v]>>w&1))go(w,s|1<<w,l+1);
  }
  go(r,1<<r,1);
 }
 let a2=0,a3=0,lens={};
 for(let s of cy){let l=s.toString(2).replace(/0/g,"").length;lens[l]=(lens[l]||0)+1}
 for(let i=0;i<cy.length;i++)for(let j=i+1;j<cy.length;j++)if(!(cy[i]&cy[j])){
  a2++;for(let k=j+1;k<cy.length;k++)if(!((cy[i]|cy[j])&cy[k]))a3++;
 }
 let dp=Array.from({length:1<<n},()=>Array(n).fill(0));for(let i=0;i<n;i++)dp[1<<i][i]=1;
 for(let s=1;s<1<<n;s++)for(let i=0;i<n;i++)if(dp[s][i])for(let j=0;j<n;j++)if(!(s>>j&1)&&(out[i]>>j&1))dp[s|1<<j][j]+=dp[s][i];
 let H=dp.at(-1).reduce((s,x)=>s+x,0);
 if(H!==1+2*cy.length+4*a2+8*a3)throw Error("OCF");
 return [cy.length,a2,a3,H,lens];
}
let A=[468,249,10,81,36,333,20,124,222],B=A.slice();B[8]^=1<<7;B[7]^=1<<8;
let x=check(A),y=check(B);
if(x.slice(0,4).join()!=="293,113,2,1055"||y.slice(0,4).join()!=="293,113,4,1071")throw Error("witness");
console.log(x,y);
```

No claim of minimizing A or D among order-nine collision pairs; the sharpness is the order and the single-edge move. This is a structural obstruction to two-coefficient reconstruction, not unrestricted Chan–Pak.
