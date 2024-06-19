const usePagination = (fetchData,initialPerPage = 10) => {
    const [currentPage,setCurrentPage] = useState(1);
    const [perPage,setPerPage] = useState(initialPerPage);
    const [totalPages,setTotalPages]
}