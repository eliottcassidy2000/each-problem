# S182 — complete classification of shared-clock ternary moves with a transitive multiport suffix

Source: [S182 changing-defect assembly](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session182_physical_returns_20261104/induction/PROOF.md). It gives the actual uniform +4 family TT3 ports {0,1,2} to TT5 ports {0,2,4} and its bit recurrence, but leaves continuation open. Here prove that, within the *entire transitive suffix class* with arbitrary port sets and arbitrary length, this is the only clock-uniform +2/+4 move, up to prepending nonport positions. No such move can repeat even once in this class.

Let B=TT_m with ports W, including its final vertex so that the full tournament is strong. Identify the port word with the positive integer f=sum_i b_i 2^i, b_i=1[i in W]. Its binary length fixes m exactly; prepending k nonport vertices multiplies f by 2^k. The inherited recurrence yields the exact joint defect

    J(f)=sum_(0<=i<j<m) b_i b_j (2^(j-i-1)+1[j=i+1]).

Indeed at the birth of position j, g=sum_{i<j}b_i 2^(j-i-1) and e=b_(j-1), so the update is J'=J+b_j(g+e). The full strong attachment with transitive prefix length s>=1 has H_s=1-J(f)+2^s f.

For any candidate transitive suffix output with physical port word f', uniform shared-clock digit H'_s=3H_s+d for every s (equivalently for two distinct clocks) is exactly

    f'=3f,  J(3f)=3J(f)−2−d,     d in {2,4}.             (1)

No other port word has the required coefficient because f is its binary representation. The identity J(2^k f)=J(f) holds since all nonzero port indices shift by k and the expression uses only their differences. Thus reduce f to odd u=f/2^v.

Define the reversed binary fractional read R(u)=sum_i b_i 2^(-i), and m=bitlength(u). Expanding uR(u) term by term gives

    J(u) = uR(u)/2 + Adj(u) − wt(u)/2
                   − (1/2)sum_(i<j) b_i b_j 2^(-(j-i)),

where Adj counts adjacent one pairs and wt counts ones. Since Adj<=m, wt<=m and the geometric double sum is <m, we obtain |J(u)−uR(u)/2|<=m.

The exact low-bit fact is that multiplication by3 toggles bit1 of every odd u while leaving bit0=1 and bit2 unchanged (check the four odd residues modulo8). The normalized R values therefore differ by >1/4: bit1 changes the read by 1/2, bit2 agrees, and all higher finite bits have total <1/4. If (1) holds for d=2 or4, then

    1/4 < |R(3u)−R(u)|
        <= 2(d+2)/(3u) + 2 bitlength(3u)/(3u) + 2m/u
        <= (16+8m)/(3u).

Thus necessarily u<(64+32m)/3. For m>=8, 2^(m-1) exceeds that bound (already 128>106.66 at m=8 and growth doubles thereafter). For m=7 it gives u<96. All solutions reduce to the finite set of odd integers 1<=u<=95. No bound on the original suffix LENGTH has been imposed: arbitrary trailing zero padding in binary lies in the factored power of2.

Exact enumeration:
```js
function J(f){let b=f.toString(2).split("").reverse().map(Number),j=0;for(let k=0;k<b.length;k++)if(b[k])for(let i=0;i<k;i++)if(b[i])j+=2**(k-i-1)+(k===i+1?1:0);return j}
let hits=[];for(let u=1;u<=95;u+=2){let d=3*J(u)-J(3*u)-2;if(d===2||d===4)hits.push([u,3*u,d,J(u),J(3*u)])}console.log(hits); // [[7,21,4,6,12]]
```

Hence for all m and all admissible port sets the unique move is f=7*2^v→21*2^v, d=4, J=6→12. This is exactly the inherited TT3→TT5 prototype with optional prepended nonports. There is NO uniform +2 move. The output odd kernel21 is not7, so there is NO second uniform digit from that output within all-transitive suffixes. This is an all-orders classification of response pairs and actual transitive suffixes, not a native-complement legality claim.

The essential separation is geometric: the ratio J(f)/f approximates its reverse binary read, while the low-bit multiplication by3 oscillates uniformly. Thus bounded additive digits cannot maintain the same normalized joint defect except at small odd kernels. The same argument excludes any indefinitely repeated shared-clock sequence with uniformly bounded integer digits in this transitive suffix class (the finite cutoff depends on the digit bound). It does not constrain genuinely nontransitive suffix interiors, altered prefix clocks between source and target, or the separate finite named return constructions. No unrestricted Hamilton count or Collatz claim follows.
