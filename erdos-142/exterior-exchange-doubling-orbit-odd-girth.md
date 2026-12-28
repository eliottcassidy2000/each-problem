# Odd cycles in exterior exchanges are confined by physical doubling orbits

Let A⊂[0,n] and B⊂[x,∞), x=min B>n, be finite AP-free integer sets. Remove the forced old points F={2s−t∈A:s<t in B}; put A'=A\F. The [exterior blocker graph](https://github.com/eliottcassidy2000/each-problem/commit/4bae33d6b0ac6388d00bcc3c344669fe3f5efe72) has edge a→b iff a<b in A' and 2b−a∈B. Its minimum vertex cover is the extra repair.

**Exact orbit split.** Let q be any odd modulus with all B ≡x mod q. Assign a the residue r(a)=x−a mod q. Every edge satisfies r(a)=2r(b). Thus no edges cross between doubling orbits O of Z/q. For r∈O put h=ord_(q/gcd(q,r))(2), with the zero orbit having h=1. If h is even, color by the parity of position in O. This sector is exactly solvable by a weighted min-cut. If h is odd, every graph odd cycle in O has length at least h+2: its directed steps have signs ±1 in the cyclic orbit coordinate, so their odd sum is a nonzero multiple of h. Both signs must occur, since the actual a→b edges strictly increase a. The sum has magnitude at most length minus two. This argument uses literal orientation and not only an unordered residue incidence.

In particular choose any q | gcd{b−x:b∈B} whose odd prime divisors p all have even ord_p(2). Then every nonzero residue lies in an even orbit. Only the single physical progression a≡x mod q can contribute a nonintegral repair LP. For unit weights this costs at most half the size of that progression inside A', hence at most (1/2)r₃(floor(n/q)+1). Proof: take an extreme half-integral optimum there, keep all coordinates one and round 1/2 to one. All other orbits already have integral optimum. The zero orbit after dividing coordinates by q is the exact scaled exterior instance: both A in that progression and B scale by the same affine map, and forced points and edges map identically. The [previous width bound](https://github.com/eliottcassidy2000/each-problem/commit/9a4af163af68897f8aa8538769e29e2e4a3a1b1f) can also be applied there or only to the odd orbits. These are upper bounds on rounding loss, not on the matching size.

**The nonzero odd-orbit girth is sharp, even with two new sites.** Fix nonzero r mod q and let its order under doubling be odd h. Take z>0 with z≡r mod q, L=h+1, x=2^L z, n=x−z. Set A={x−2^i z:0≤i≤L}, B={x,2x−2z}. The old set is AP-free because three distinct powers of 2 cannot form an AP. The second target is congruent to x because (2^L−2)z≡0. All A's residues are nonzero and on the same orbit, so no old point is forced (indeed F could only be 2z, absent). The first target gives the entire upward length-L chain, and the second gives its edge from first to last. They form an odd cycle of length L+1=h+2, which is therefore a shortest odd cycle. Example q=7,z=1: A={0,8,12,14,15}, B={16,30}; the cycle is 0–8–12–14–15–0. No claim is made for sharpness on the zero orbit.

Checked this sharp family on 1,416 named odd-order residues for q≤181. This does not guarantee favorable batches for actual near-maximizers, or bound either signed mean in [dossier issue 5](https://github.com/0thernes/erdos-142-frontier-dossier/issues/5).

```js
const qmax=181;
function gcd(a,b){return b===0? a:gcd(b,a%b)}
function ord(q){if(q===1)return 1;let u=2%q,h=1;while(u!==1){u=2*u%q;h++}return h}
const ap=A=>!A.some(a=>A.some(b=>a<b&&A.includes(2n*b-a)));
let checks=0;
for(let q=3;q<=qmax;q+=2)for(let r=1;r<q;r++){
 const h=ord(q/gcd(q,r));if(!(h%2))continue;
 const L=h+1,z=BigInt(r),x=2n**BigInt(L)*z,A=[];
 for(let i=0;i<=L;i++)A.push(x-2n**BigInt(L-i)*z);
 const B=[x,2n*A[L]-A[0]],F=2n*B[0]-B[1];
 if(!ap(A)||A.includes(F)||(B[1]-B[0])%BigInt(q))throw Error("carrier");
 for(let i=0;i<L;i++)if(2n*A[i+1]-A[i]!==x)throw Error("chain");
 if(A.some(a=>(x-a)%BigInt(q)===0n))throw Error("wrong orbit");
 checks++;
}
text({checks});
```
