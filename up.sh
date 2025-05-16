# UPDATE

tree > /Users/air/github/wws/Rude-Casino/help/tree.txt
open -a TextEdit /Users/air/github/wws/Rude-Casino/help/tree.txt

find . -depth -type f -name ".DS_Store" -exec rm -rf {} \; && l
git add .
git add -Af
git commit -am "Add"
git push origin --force
git status -u
