# S286 — exact invariant hole count and optimal sparse-bank allowance

Archive [S286 additive bridge](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session286_precise_bridges_20261112/additive/PROOF.md). We retain its physical full-central fusion count law and CRT digit inverse. The new arithmetic theorem relaxes the complete-digit requirement when some other banks have excess length. Physical supply of those specified banks remains conditional.

Take pairwise coprime odd h_i>1, D=product h_i, w_i=D/h_i, r banks, m_i>=h_i-1. Write S=sum_i w_i m_i and F=(r-1)D-sum_i w_i. Assume r>=2. Use the inherited physical count H0+2 sum_i w_i E_i, with full-central banks and their actual baseline H0.

**Sharp hole count with NO separation assumption.** With E_i=[0,m_i], the entire bounded weighted sum contains exactly S-F integers. In particular exactly F+1 holes occur, even when S<2F+1 (the low/high Frobenius ranges overlap). The two reflected sets of actual holes are always disjoint under the stated minimal caps, irrespective of overlap of their bounding intervals.

Proof: for each residue modulo D choose its unique CRT digits a_i in [0,h_i-1], and put R=sum_i w_i a_i. Let m_i=h_i t_i+s_i, 0<=s_i<h_i. The complete support with that residue consists exactly of R+D c, 0<=c<=Q(a), with
    q_i(a)=t_i-[a_i>s_i]>=0,   Q(a)=sum_i q_i(a).
There are Q(a)+1 values. Sum over all D choices of a:
    |support|=D(1+sum_i t_i)-sum_i (D/h_i)(h_i-1-s_i)
             = S-F.
The canonical digits of S-z are m_i-a_i modulo h_i; its quotient is Q(a)-c. A hole of the unbounded semigroup has c<0, while a reflected hole has Q(a)-c<0. Both cannot occur because Q(a)>=0. The two Frobenius hole lists thus remain disjoint even if their potential intervals overlap. QED. The archive's sufficient disjointness condition S>=2F+1 is unnecessary for hole counting; it remains sufficient for the stated continuous middle interval bound.

**Optimal completion using ONE sparse bank.** Fix an index i. Every other bank is complete [0,m_j]; the i-th bank is any subset E_i of [0,m_i]. For each residue a in [0,h_i-1] define
    T_a={t>=0: a+h_i t in E_i},
    q_a=floor((m_i-a)/h_i).
Put
    L_min=sum_(j!=i) floor((m_j-h_j+1)/h_j).
Then the sparse construction has exactly the SAME support as the all-complete construction iff, for every a:
1. T_a contains both 0 and q_a (one point if q_a=0);
2. the gap between consecutive points of T_a is at most L_min+1.

Proof: fix the entire CRT residue vector. Its normalized quotient support is T_a+[0,L] where L=sum_(j!=i) q_j>=L_min. Intervals [t,t+L] cover the complete quotient interval [0,q_a+L] exactly iff they start at 0, end at q_a+L and overlap or touch without an integer gap. This gives the two conditions with L in place of L_min. The minimum L_min is realizable independently of a by choosing the maximal residue h_j-1 in each of the other banks. Consequently testing L_min is necessary and sufficient for ALL residue vectors, hence for equality of the whole support. This uses actual digit sets, not their gcd.

**Minimum size.** For each a the minimum number of selected quotients is 1+ceil(q_a/(L_min+1)), including q_a=0. The lower bound is the maximum allowed gap times the number of gaps. Attain it with 0,L_min+1,2(L_min+1),... and the final endpoint q_a. Sum over residues for the exact minimum sparse-bank cardinality. When L_min=0 the complete bank is necessary; if the other banks have sufficiently long caps, only the two endpoint layers per residue are necessary. No independence assumption about which physical digits actually exist.

Example: h=(3,5), m=(8,9). The second bank is complete; L_min=1. In the first bank keep only {0,1,2,6,7,8}, deleting the entire middle layer {3,4,5}. Each residue quotient set is {0,2}; adding [0,L] for L>=1 fills the missing quotient1. All weighted counts of the original nine-by-ten box remain attainable, and 6 is the minimum size of the first bank in this chart. This is an arithmetic example, NOT an asserted actual h3 central six-bank (earlier physical h3 obstructions still apply). For a fixed physical incomplete bank, the theorem supplies a precise excess-capacity requirement for the other banks; it cannot cure a missing residue or missing endpoint.

Literal controls: 125 complete cap boxes over (3,5), (3,7), (5,7), (3,5,7), (3,5,7,11), with exact support enumeration; 325 sparse-minimum replacement checks preserving the entire support. The theorem is unrestricted in r and cap sizes in its stated domain.

Roots: the old SAGBI Apéry module (THM3703), Zeckendorf Ferrers carry gaps, and the S280 paid width-doubling seam. This is complementary to the recent local-residue controller and exact full-central sandwich criterion: all local residues remain necessary, but the physical bank need not have a full consecutive digit interval if other compatible deletion types can pay its quotient gaps. Absolute baseline anchoring and actual full-central supply remain open.
