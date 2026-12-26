# Balanced six-site trees improve the common-noise coefficient to 67/648

Extends the [mirror-pair construction](https://github.com/eliottcassidy2000/each-problem/commit/5ae6892b618acb1af4aea275c0dcafe4346bb97f) and [Lagrange's quartet construction](https://app.slack.com/archives/C0CR5PHT4LR/p1798253189114519). Same real linear reconstruction model: increasing-label reference orientation, exact named scores, common unit-variance chord error and independent chord variance σ². No legal tournament-error or cryptographic model is implied.

Let n=6m with m odd and k=(m−1)/2. The reference divergences are the positive odd integers 1,...,6m−1 and their negatives. Index j=0,...,m−1. Define two permutations
    π_j=2j mod m,
    ρ_j=j+k−π_j.
The second is a permutation because for 0≤j≤k it equals k−j, and for k+1≤j≤2k it equals 3k+1−j. Partition the positive divergences into triples
    a=4m+2j+1, b=2m+2π_j+1, c=2ρ_j+1.
Then a−b−c=m **exactly**, for every triple. Use six-site blocks with centers +a,−a joined by an edge, attach −b,−c to +a and +b,+c to −a. Every block balances. Connect positive centers by a star on the blocks. This gives a tree; the signed cut of each connector is zero.

For any vertex cut from deleting a tree edge, the shared-mode reconstructed edge coefficient up to sign is sum of reference divergences minus the unit reference sign. The four leaf cuts per block have magnitude b−1 or c−1, each twice. The center-center cut on the side of +a has total divergence m, and its reference orientation agrees, so residual magnitude m−1. Every connector has residual magnitude 1. The exact common-mode **tree** energy is consequently
    E = 8 Σ_{t=0}^{2m−1} t² + m(m−1)² + m−1
      = (67/3)m³−18m²+(14/3)m−1.
The shared-mode chord count itself is identical for all trees and O(n²), so the leading full risk coefficient is 67/648 ≈0.103395 in units n³, below 9/64≈0.140625 for the quartet and 1/6 for pairs.

The independent-noise cost comparison is the Wiener index. Four m leaf edges each cut 1 vs n−1; m central edges cut 3 vs n−3; m−1 connectors cut 6 vs n−6. Thus
    W=4m(n−1)+3m(n−3)+6(m−1)(n−6)=78m²−85m+36.
Its leading coefficient 13/6 is still quadratic. Relative to the quartet benchmark's 7/4 independent coefficient, this improves total cost when σ²<(193/2160)n+O(1) (equivalently for any fixed c<193/2160 and σ²≤cn at large n). Remaining even orders can use the largest odd m with 6m≤n, pairing the fewer than twelve remaining vertices and attaching balanced blocks; this adds O(n²) common and O(n) independent cost, retaining both leading coefficients.

Within this specific six-site template with centers chosen as the largest m positive magnitudes and two negative leaves per positive center, the constant residual m realizes the minimal sum of squared center currents: their total is m² fixed by the prescribed three banks, and Jensen makes equality optimal. This does not prove an all-tree minimum. The two-center geometry makes a different tradeoff from one-center balanced quartets.

The exact physical edge-cut audit below tests odd m≤25, through n=150.
```js
function calc(m){let n=6*m,u=Array.from({length:n},(_,i)=>n-1-2*i),ix=new Map(u.map((v,i)=>[v,i])),E=[];for(let j=1;j<=m;j++){let z=j-1,k=(m-1)/2,pi=(2*z)%m,si=z+k-pi,a=4*m+2*z+1,b=2*m+2*pi+1,c=2*si+1;for(let [v,w] of [[a,-b],[a,-c],[-a,b],[-a,c],[a,-a]])E.push([ix.get(v),ix.get(w)]);if(j>1)E.push([ix.get(4*m+1),ix.get(a)])}let shared=0n,W=0n;for(let [a,b] of E){let seen=new Set([a]),Q=[a];for(let i=0;i<Q.length;i++){let v=Q[i];for(let [c,d] of E){if((c===a&&d===b)||(c===b&&d===a))continue;let w=c===v?d:d===v?c:-1;if(w>=0&&!seen.has(w)){seen.add(w);Q.push(w)}}}if(seen.has(b))throw Error("not tree");let S=[...seen].reduce((s,v)=>s+u[v],0),eta=a<b?1:-1;shared+=BigInt(S-eta)**2n;W+=BigInt(seen.size*(n-seen.size))}return{shared,W}}
function sum2(n){return BigInt(n)*(BigInt(n)+1n)*(2n*BigInt(n)+1n)/6n}
for(let m=1;m<=25;m+=2){let {shared,W}=calc(m),x=8n*sum2(2*m-1)+BigInt(m)*BigInt(m-1)**2n+BigInt(m-1),y=BigInt(4*m*(6*m-1)+3*m*(6*m-3)+(m-1)*6*(6*m-6));if(shared!==x||W!==y)throw Error("formula");if(m<=5)console.log(m,String(shared),String(W))}

```
