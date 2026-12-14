if [[ -z "$1" ]] ; then
    echo "No argument provided"
    else
	while [[ -n "$1" ]]; do
	    mkdir "$1"
	    shift
	done
fi
