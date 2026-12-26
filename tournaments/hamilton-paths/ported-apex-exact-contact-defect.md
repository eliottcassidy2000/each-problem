# The even-port inequality has an exact missing-contact term

In [Hadamard's apex proof](https://app.slack.com/archives/C0CR5PHT4LR/p1798313706126029), add apex u whose only outgoing arc is u→v. Write H_end(v) for the paths of T ending at v. Then

2E(T,v) = H(T) − H_end(v) + B(T,v),

where B counts ordered two-path covers (L,R) of T, both nonempty, with R starting at v and L ending at an outneighbor of v. Given L,R insert u between them. The arc from L to u is automatic, while removing u leaves a missing downward contact because v beats the last site of L. Conversely every Hamilton path on T+u ending at u comes from an old path not ending at v. Every other path either starts u→v or has the displayed split. If the last site of L beats v, deleting u gives an old Hamilton path, and the union of these good cases is exactly H(T) old paths. Odd-cycle packing gives H(T+u)=H(T)+2E(T,v), proving the identity. The analogous unrestricted suffix split gives S(T,v)=H(T)+B(T,v). In particular 2E=S−H_end(v) exactly, not merely an inequality. A path-cover DP can now compute E from S and one endpoint count.

To exploit the term for the induction, it is necessary to control named failed contacts, not only class sizes. The stated identity does not give the proposed E≥2h_(k−1) floor.

The [ordered path-cover composition](https://github.com/eliottcassidy2000/math/commit/6b6249342e2aa8fdd7563a74ba12634724d94f04) supplies the exact carrier; [first-return isolation](https://github.com/eliottcassidy2000/math/commit/6f078dca77fb7e012b245b808b124f9daf7b419e) explains why one marked cut can be counted without overlaps; [the raw score pushforward](https://github.com/eliottcassidy2000/each-problem/commit/49aebcec42a27d46742ccfbcd0e57bf975432c6a) shows why boundary measures cannot be replaced by uniform type counts.