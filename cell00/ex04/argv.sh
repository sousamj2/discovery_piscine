if [[ -z "$1" ]] ; then
    echo "No argument provided"
    else
	echo $1 ;
	if [[ -n "$2" ]] ; then
	    echo $2 ;
	    if [[ -n "$3" ]] ; then
		echo $3 ;
	    fi
	fi
fi


