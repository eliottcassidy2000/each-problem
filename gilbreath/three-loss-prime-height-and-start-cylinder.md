# The synchronized three-loss slab has a prime height and a narrow start cylinder

Use precisely the [archived conditional slab hypotheses](https://github.com/eliottcassidy2000/math/blob/c2283ff5afb751533e205c23e72a8cf2dd2ed6f9/research/nine-clock-joint-petersen-seams-divisor-obstruction-and-residue-fence.md): N=345744867380 consecutive prime gaps 2(1+Ht_i) with nonnegative integer t_i, height H≥345744867421 synchronized by H≡−2 mod 255255, wheel-unit prime labels, and total span strictly below T=179309272057865952311340. This complements the [singleton-occurrence test](three-loss-singleton-parity-run-count-veto.md) and the already stronger published [unconditional location floor](https://github.com/eliottcassidy2000/math/blob/main/research/gilbreath-three-loss-live-coordinate-location-transfer.md); no improvement to that absolute location floor is claimed.

## Prime height, with exact candidate inventory

Two adjacent t_i=0 would give three primes in an arithmetic progression of difference two, impossible here modulo 3. Thus sum t_i≥N/2, and H≤floor((T−1−2N)/N)=518617307079. This is strictly less than 2(N−1).

If H has an odd proper prime divisor ℓ, then ℓ≤H/2<N−1. Along the N+1 labels, P_i≡P_0+2i mod ℓ. The first label divisible by ℓ must equal ℓ. In its first hit index j<ℓ, every prior gap is 2 (any positive t gives a gap larger than ℓ). Thus j≤1, and the next hit at j+ℓ is still in the slab and is strictly greater than ℓ, contradiction. The only remaining composite possibility is a power of two, but its residue mod 15 is one of 1,2,4,8, never −2. Therefore **H is an odd prime**. This holds at every absolute location under these hypotheses.

The exact interval/congruence leaves 70,023 prime height candidates. The first is 345749789383 and the last is 518614601503. This count is a sieve on 677,254 possible heights, not a scan up to those integers.

## Exact modular start mark and cheap-run guard

The starting prime exceeds H, for example by the already known unconditional slab location floor. Since P_i≡P_0+2i mod H and H>N, the forbidden starting classes are exactly {−2i: 0≤i≤N} in Z/H. The allowable classes form the complementary cyclic interval in the coordinate −P_0/2, with precisely H−N−1 residues. At the first actual height this leaves only 4,922,002 of 345,749,789,383 classes (about 0.001424%). This interval is an exact local primality constraint modulo H, not a sufficient condition for the other primes. The CRT modulus 255255 is coprime to each eligible H and does not substitute for the start-phase restriction.

Let p be the first prime in {19,23,29,31,37} not dividing H+2. At least one exists by multiplying these five primes by 255255 and using the bound on H. Any segment of alternating t=0,1 that contains p labels of the same index parity covers every class modulo p: the two-gap stride is 2(H+2), a unit modulo p. Thus the length of a purely alternating segment is at most 2p−3 gaps at these absolute locations. Indeed 2p−2 gaps would supply p labels on one parity. The worst candidate 501401225323 has p=37 and actually is a prime height candidate, so the bound 71 on this route cannot be reduced solely by choosing an earlier omitted prime in the list. This is a necessary modular guard, not a statement that the threshold-length patterns occur as consecutive primes.

```js
const N=345744867380,W=255255,Hmin=345744867421,Hmax=518617307079;
const h0=Hmin+((W-2-Hmin)%W+W)%W,K=Math.floor((Hmax-h0)/W)+1;
const L=Math.floor(Math.sqrt(Hmax)), P=new Uint8Array(L+1),S=new Uint8Array(K);
function inv(a,p){let b=1,k=p-2;while(k){if(k&1)b=b*a%p;a=a*a%p;k>>=1;}return b;}
for(let q=2;q<=L;q++)if(!P[q]){
 if(q*q<=L)for(let j=q*q;j<=L;j+=q)P[j]=1;
 if(W%q)for(let j=((q-h0%q)*inv(W%q,q))%q;j<K;j+=q)S[j]=1;
}
let n=0,F=0,G=0,last=0;
for(let i=0;i<K;i++)if(!S[i]){
 let h=h0+i*W;if(!n)F=h;G=h;n++;
 if([19,23,29,31].every(p=>(h+2)%p===0))last=h;
}
if(K!==677254||n!==70023||F!==345749789383||G!==518614601503||
 F-N-1!==4922002||last!==501401225323||W*19*23*29*31*37<=Hmax+2)
 throw Error("height certificate");
```
