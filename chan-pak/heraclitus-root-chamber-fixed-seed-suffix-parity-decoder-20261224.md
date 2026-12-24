# Root-change dagger chamber: exact fixed-seed suffix decoder and canonical parity orbits

2026-12-24. Extends [Gauss's dagger norm](https://github.com/eliottcassidy2000/each-problem/commit/3cbceed663c55149099a19b5bb30ab5daec38cbc) and [THM-4904 actual twin/parity/physical-height proof](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/root_change_carmichael_chamber_20261107/PROOF.md). No claim about all singleton values.

For any physically realized state (D,E,U,d), use R=D−E and W=U−d. The inherited inequalities are 0≤E≤d, d≤R≤W, d≥1. The even dagger norm is N=W²+2dR+E². Thus
    W² < N ≤ (W+d)².
This strictly extends the square interval at d=1 to any prefix and any fixed denominator d. On an O/Z suffix, d stays fixed and W transforms as O:2W+d, Z:2W. For a fixed starting state with W=W0≥d, each suffix of length c corresponds to binary b∈[0,2^c−1], O=1,Z=0, and
    W=2^c W0+d b.
Therefore its norm lies in the disjoint half-open interval
    ((2^c W0+d b)², (2^c W0+d(b+1))²].
For different lengths, the entire intervals are disjoint since 2^c(W0+d)≤2^(c+1)W0. Hence **every J-free suffix of any fixed physical starting state has a distinct even norm**, even when d is large.

A logarithmic exact decoder: set z=ceil√N−1. Locate the unique c≥0 satisfying 2^c W0≤z<2^c(W0+d), or reject. Then b=floor((z−2^c W0)/d) is the only candidate suffix (keep its leading Z padding to length c). Run the actual matrices to test equality. One must verify the norm inside the interval; not every integer in the interval is realized. If c≥1 then E is either 0 or d, and necessary modular check N≡(2^c W0)² (mod d) follows. Fixed prefix known, O(log N) steps suffice.

## K=2: parity reduction and no within-prefix duplicates
The dagger-fixed two-J chamber has A=B J C with B,C J-free, w=A A^dagger; its value is the even norm of this state. Fix B. Immediately after J, d=D_B, W0=U_B. The theorem decodes at most one C for a proposed N. Therefore every collision in this chamber must involve distinct B.

The old actual matrix identity OJ=JZ moves the single J in A. Its full orbit has a canonical leftmost form B' J Z^r C', with B' empty or ending Z and C' empty or beginning O. All elements are B' O^j J Z^(r−j) C' for 0≤j≤r. Each state is identical by the old matrix identity, so the norm is identical as well. The involution j↔r−j cancels all these contributions if r odd, and leaves exactly one if r even. This is a systematic orbit reflection of the old twin, not a new independent word identity.

Using THM-4904 parity law, for N>1 the parity of M_2(N) is obtained by summing mod2 over only B empty or ending Z, decoding the single candidate C for each, accepting its actual norm equality and an EVEN length of the initial Z run. This is an exact parity test, with no need to enumerate the second suffix bank. Enumerate only B with U_B<sqrt(N) (or boundary via z); the inherited U_B≥2^|B|+1 gives O(sqrt N) possible B and O(log N) arithmetic steps per B. Still not a proof that the surviving canonical B values have even multiplicity or that M_2>1 for every odd number.

Testing all A with exactly one J and total O/Z length ≤11 gave 45,057 exact interval and candidate decodings, and 23,713 distinct-value comparisons of the old full chamber parity with the reduced canonical bank (within the same length cutoff, which the old identity preserves).

```js
let t=[1,0,2,1];const O=([D,E,U,d])=>[D,0,2*U,d], Z=([D,E,U,d])=>[D-E+U,d,2*U-d,d], J=([D,E,U,d])=>[D-E+U,D-E,D+U,D],walk=(x,w)=>{for(let c of w)x=(c==="O"?O:c==="Z"?Z:J)(x);return x},norm=([D,E,U,d])=>(U-d)**2+2*d*(D-E)+E*E;
const words=a=>Array.from({length:2**a},(_,i)=>i.toString(2).padStart(a,"0").replace(/0/g,"Z").replace(/1/g,"O")).map(x=>a===0?"":x);
let full=new Map,can=new Map,check=0;for(let total=0;total<=11;total++){for(let b=0;b<=total;b++)for(let B of words(b))for(let C of words(total-b)){
 let x=walk(J(walk(t,B)),C),v=norm(x);full.set(v,(full.get(v)||0)+1);
 let y=J(walk(t,B)),D=y[3],W=y[2]-D,z=Math.ceil(Math.sqrt(v))-1,s=2**C.length*W;
 if(!(s<=z&&z<s+2**C.length*D))throw Error("window");
 let k=Math.floor((z-s)/D),rec=C.length?k.toString(2).padStart(C.length,"0").replace(/0/g,"Z").replace(/1/g,"O"):"";if(rec!==C)throw Error("decode");check++;
 if(!B.endsWith("O")&&(C.match(/^Z*/)[0].length%2===0))can.set(v,(can.get(v)||0)+1);
}}
for(let [v,k] of full)if((k-(can.get(v)||0))%2)throw Error("parity");
console.log(check,full.size)
```
The next real challenge is the cross-prefix collision between distinct normalized B states. It cannot arise by changing only their own C.
