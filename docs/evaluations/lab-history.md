# Private local evaluation history

On Linux, private history defaults to `$XDG_DATA_HOME/careeros/evaluation-lab` or `~/.local/share/careeros/evaluation-lab`. To choose another location, supply an absolute `--data-dir` path. Production handlers do not open Lab history.

Keep RunRecord persistence inside the trusted runner. HTTP import accepts bounded artifact bytes.

Immutable checkpoints can consume substantial disk space. Users choose when to delete history.

## Verification

Storage failure tests use a local BeforeWrite seam and temporary Linux directories. Filesystem-wide power-loss behavior requires separate evidence.
