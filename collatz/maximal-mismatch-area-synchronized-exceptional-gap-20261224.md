# Collatz: maximum mismatch area, synchronization, and an exceptional gap occur together

Strengthens the [bridge-area synchronized clique obstruction](https://github.com/eliottcassidy2000/each-problem/commit/ba5315fde443ed0a9a3690961d82063cca9f0902) and tests the [target-aware gap guard](https://github.com/eliottcassidy2000/each-problem/commit/1109c2778fa171c6a4c56469f59e8898bc2c4cfe). We found an actual positive integer pair whose correction-prefix area is 2080 at 64 mismatches, with full value-and-odd-count synchronization and a gap in the exceptional guard. Thus even the above-bridge condition cannot by itself force gap avoidance. The missing extra information matters: this pair has an extremely small gap relative to its height and is not a permanent pair.

## Exact physical pair

Let D=64, K=175, M=775, set

    x=2^175*775-1,
    y=2^175*775-2^64,
    Delta=2^64-1.

The first K shortcut inputs of x are odd, since x+1=2^K M. The first D inputs of y are even; after them y=2^(K-D)M-1, so it has K-D consecutive odd inputs. Thus until time K the first trajectory takes only odd inputs, the second takes D evens then only odds. Their first D mismatch signs all have the same orientation; the following inputs agree.

The normalized correction of an all-odd prefix of length j is sum_{i=0}^{j-1} 2^i/3^(i+1)=1-(2/3)^j. For x this is always <1. For y at ordinary time D+j it is 2^D(1-(2/3)^j). The first correction reaching Delta solves 2^D(2/3)^j<=1, i.e. 2^(D+j)<=3^j. The least j is 110, checked by integer powers at 109 and 110; D+j=174<K. Therefore H=174, the actual first threshold. Exactly 64 mismatches have occurred and the mismatch area is

    A_obs=1+2+...+64=2080.

This is not just above the bridge ceiling 1024, but the largest possible 64-sign area. The gap is odd, with Delta≡-1 mod2^64. It lies in the sign-2 exceptional guard: chronological parity words 001 and 100 at time three (binary masks 4 and 1 in chronological low-bit order), shifted in the direction giving gap -1, have both one odd input and equal endpoint for gap -1. For our actual positive gap, the same word pair has post-three-step gap (3Delta+3)/8=3*2^61 (swap the starts of the known x=4,y=5 meeting). Hence there is a legal slope-zero guard witness with 61 matching steps available, more than L_2=46 (or any guard threshold <=61 at t=3). Its words are feasible by the affine parity criterion; it is not the actual high-area pair's prefix.

Direct integer iteration gives for *both* x and y the same arrival time 1456 at value 1 and odd-input count 802. This is full synchronization. The two trajectories may synchronize earlier, which is immaterial. Their exact integers are

    x=37115126380345745788366217063796550540766338115384115199
    y=37115126380345745788366217063796550522319594041674563584.

## Infinite synchronized lifts and conditional permanent cliques

Let N=1456,J=802,P=3^J; C_x=2^N-P x and C_y=2^N-P y are the two full parity-word affine numerators. Both are positive. For any positive target W≡1 modP, set x_W=(2^N W-C_x)/P and y_W=(2^N W-C_y)/P. They have the same first N parity words as the displayed pair, since each lies in the same residue modulo 2^N. Thus the same gap, same correction threshold and area, and synchronization at W hold exactly. This produces infinitely many synchronized physical pairs.

If any permanent seed exists, take a permanent w coprime to 3 as in the preceding cliff construction. Choose a>=0 with 2^a w≡1 modP (2 generates the units mod3^J). Then W=2^a w is permanent, so x_W,y_W would be permanent, with above-bridge area and exceptional gap. This is conditional, not a proof that there are nonconvergent seeds.

More strongly choose g distinct exponents a_i in that congruence progression, set A=max a_i, and prepend A-a_i common even steps to the corresponding inverse pairs. The resulting 2g starts

    X_i=(2^(N+A)w-2^(A-a_i) C_x)/P,
    Y_i=(2^(N+A)w-2^(A-a_i) C_y)/P

all have endpoint w at time N+A and count J. Every named pair (X_i,Y_i) has correction-stop depth A-a_i+174, exactly 64 mismatches and area 2080. Its odd normalized gap remains Delta and hence exceptional (the guard allows initial equal even steps). All starts are distinct: v2(C_x)=0 and v2(C_y)=64; if C_y=2^64 C_x then C_y-C_x=P(2^64-1) would force C_x=P, impossible since 3^J would divide 2^N. Choose any number of such indices. This gives arbitrarily many exceptional above-bridge pairs within a single actual synchronized group, conditionally permanent if w is permanent. Cross pairs are not asserted to have the same area.

## The missing macroscopic condition is real

The original pair's gap fraction is Delta/x<5e-37. In every lifted pair it stays at most this fraction, since the lift uses a positive target at least 1 and common initial even steps preserve ratio. These examples do *not* have a gap comparable to an ordinary fixed fraction of the maximizing population cutoff, nor are they necessarily in its maximizing group. A uniform claim that synchronization + huge area forces rare-gap avoidance is now refuted, but a claim using macroscopic separation or the paper's optimizing premise is untouched. That is where the next meaningful effort belongs.

## Reproducible certificate (no stochastic assumptions)

```js
const D=64n,K=175n,M=775n
const x=(1n<<K)*M-1n,y=(1n<<K)*M-(1n<<D),gap=x-y;
function run(n){let t=0,j=0;while(n!==1n&&t<10000){if(n&1n){n=(3n*n+1n)/2n;j++}else n/=2n;t++}return [n,t,j]}
for(const v of [x,y]){let [u,t,j]=run(v);if(u!==1n||t!==1456||j!==802)throw Error("sync");}
let X=x,Y=y,Jx=0,Jy=0,A=0n,B=0n,m=0,s=0,area=0,h=0,scale=3n**1456n;
while(A<gap*scale&&B<gap*scale){
 let e=Number(X&1n),f=Number(Y&1n);if(e!==f){m++;s+=e-f;area+=Math.abs(s)}
 if(e){Jx++;A+=(2n**BigInt(h))*scale/3n**BigInt(Jx);X=(3n*X+1n)/2n}else X/=2n;
 if(f){Jy++;B+=(2n**BigInt(h))*scale/3n**BigInt(Jy);Y=(3n*Y+1n)/2n}else Y/=2n;
 h++
}
if(h!==174||m!==64||area!==2080||Jx!==174||Jy!==110)throw Error("threshold");
console.log({h,m,area,Jx,Jy});
```

The witness arose by exact integer search over M=1,...,775 with fixed D=64,K=175, comparing 2J-t at first arrival to 1, then checking the actual common time. No claim of a general synchronization theorem is made from that search.

Three archive lenses:
- [Rapidity coordinates and Collatz drift](https://github.com/eliottcassidy2000/math/commit/77a0cbc43012988240f30730d19a493ea0bcc8a9): the sign/count drift and the physical height coordinate are distinct and neither determines the other.
- [Doublet descent vs per-level gap](https://github.com/eliottcassidy2000/math/commit/32066f11096544d0cf2a424c312fd253b03eb9e0): a local bound may be positive at each level yet fail to supply the uniform global quantity. Here extraordinarily small relative gaps survive all the local area and residue tests.
- [Kravitz-family correction to a spectral-gap claim](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-2805-from-kind-pasteur-2026-07-23-kps-s134-retraction-of-my-sgc.md): explicit families test a hoped-for variational separation. Our synchronized lifts likewise invalidate a too-strong exclusion statement without claiming the correct variational premise false.

Next: prove a restriction incorporating macroscopic separation and the actual synchronized population maximizer. Global Collatz remains open.
