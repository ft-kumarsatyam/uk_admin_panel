
import React, { useContext, useEffect, useState } from 'react'
import PageTitle from '../../../jsx/layouts/PageTitle';
import ReactPaginate from 'react-paginate';
import { Button, Form } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { getOrganisationList } from '../../../services/adminApiService/organisationApi/OrganisationApiService';
import { useNavigate } from 'react-router-dom';
import { getIndividaulList } from '../../../services/adminApiService/individualApiService/IndividualAPiService';
import { formatDateTime } from '../../../utils/dateTimeFormate';
import { formatStatus, getStatusColor } from '../../../utils/colorAsperStatus';
import FilterNumber from '../../../jsx/components/FilterNumberDropDown/FilterNumber';
import SearchFilter from '../../../jsx/components/SearchFilter/SearchFilter';
import useSearchValue from '../../../hooks/useSearchValue';
import { LocationContext } from '../../../context/LocationContext';
import DistrictFilter from '../districtFilter/DistrictFilter';
import CategorySubCategoryFilter from '../categorySubCateogoryFilter/CategorySubCategoryFilter';
import { useCategoryFilter } from '../../../context/CategoryFilterContext';
import RefreshButton from '../../../jsx/components/RefreshButton/RefreshButton';
import { useFilterReset } from '../../../hooks/useFilterReset';
import SportFilter from '../sportFilter/SportFilter';
import { useSport } from '../../../context/SportContext';
import DownloadExcelButton from '../../../jsx/components/DownloadExcelButton.jsx/DownloadExcelButton';
import { IndividualExcelHeaders } from './IndividualExcelHeader';
const IndividualList = () => {
    const { selectedDistrictId, setSelectedDistrictId } = useContext(LocationContext);
    const { selectedSubCategoryId, setSelectedSubCategoryId } = useCategoryFilter();
    const [organisationdataList, setOrganisationdataList] = useState([]);
    const [loading, setLoading] = useState(false);
    const [currentPage, setCurrentPage] = useState(1);
    const [perPage, setPerPage] = useState(10);
    const [selectedStatus, setSelectedStatus] = useState(0);
    const navigate = useNavigate();
    const handleVerificationClick = (id) => {
        localStorage.removeItem('remarksIndividual');
        navigate(`/verification-Individual-form/${id}`); // Absolute path
    };
    const [selectedCategory, setSelectedCategory] = useState('');
    const [selectedSubCategory, setSelectedSubCategory] = useState('');
    const { selectedSportId, setSelectedSportId } = useSport();


    const handleStatusChange = (e) => {
        setSelectedStatus(e.target.value);
        setCurrentPage(1);
    };
    const { searchValue, setSearchValue, debouncedSearchValue, setDebouncedSearchValue } = useSearchValue();
    const getOrganisationListApi = async (perPage, currentPage, selectedStatus, searchValue, selectedDistrictId, selectedSubCategoryId, selectedSportId) => {
        setLoading(true);
        try {
            const response = await getIndividaulList(perPage, currentPage, selectedStatus, searchValue, selectedDistrictId, selectedSubCategoryId, selectedSportId);
            setOrganisationdataList(response?.data?.data);
        } catch (error) {
            console.error('Login error:', error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        getOrganisationListApi(perPage, currentPage, selectedStatus, debouncedSearchValue, selectedDistrictId, selectedSubCategoryId, selectedSportId);
    }, [currentPage, perPage, selectedStatus, debouncedSearchValue, selectedDistrictId, selectedSubCategoryId, selectedSportId]);

    const handlePageChange = (event) => {
        const selectedPage = event.selected + 1;
        setCurrentPage(selectedPage);
    };
    const handleRefresh = useFilterReset({
        setSearchValue,
        setDebouncedSearchValue,
        setSelectedStatus,
        setSelectedDistrictId,
        setSelectedSubCategoryId,
        setCurrentPage,
        setSelectedCategory,
        setSelectedSubCategory,
        setSelectedSportId,
        setPerPage,
        setCurrentPage,
        fetchFunction: getOrganisationListApi,

    });

    useEffect(() => {
        setCurrentPage(1);
        setPerPage(10);
        setSelectedStatus(0);
        setDebouncedSearchValue("");
        setSelectedDistrictId("");
        setSelectedSubCategoryId("");
        setSelectedSportId("");
    }, []);
    return (
        <>
            <PageTitle
                activeMenu="Individual List"
                motherMenu="Manage Registration"
            />
            <div className="col-12">
                <div className="card">
                    <div className="px-3 d-flex justify-content-between">
                        <div className="d-flex mt-3">
                            <div>
                                <FilterNumber value={perPage} onChange={setPerPage} />
                            </div>
                            <div>
                                <SearchFilter searchValue={searchValue} setSearchValue={setSearchValue} />
                            </div>
                            <div className="mx-2">
                                <CategorySubCategoryFilter typeId="1"
                                    selectedCategory={selectedCategory}
                                    setSelectedCategory={setSelectedCategory}
                                    selectedSubCategory={selectedSubCategory}
                                    setSelectedSubCategory={setSelectedSubCategory}
                                />
                            </div>
                            <div>
                                <RefreshButton refreshCallback={handleRefresh} />


                            </div>

                        </div>
                        <div className="d-flex mt-3">
                            <div>
                                <Form.Select
                                    value={selectedStatus}
                                    onChange={handleStatusChange}
                                    className="me-2"
                                    style={{ width: '160px', padding: '11px' }}
                                >
                                    <option value="0">All Status</option>
                                    <option value="reject">Reject</option>
                                    <option value="pass">Pass</option>
                                    <option value="final_submit">Final Submit</option>
                                    <option value="ongoing">ongoing</option>
                                    <option value="ask_for_resubmit">Ask for Resubmit</option>
                                </Form.Select>
                            </div>
                            <div className="mx-1">
                                <DistrictFilter />

                            </div>
                            <div>
                                <SportFilter />
                            </div>

                        </div>
                       

                    </div>
                     <div className="mx-3">
                            <DownloadExcelButton data={organisationdataList}
                                headers={IndividualExcelHeaders}
                                fileName="Individual.xlsx" />
                        </div>
                    <div className="card-body">
                        {loading ? (
                            <div className="text-center">
                                <div className="spinner-border text-primary" role="status">
                                    <span className="sr-only">Loading...</span>
                                </div>
                            </div>

                        ) : (

                            <div className="w-100 table-responsive">
                                <div id="example_wrapper" className="dataTables_wrapper">
                                    <form>
                                        <table id="example" className="display w-100 dataTable">
                                            <thead>
                                                <tr>
                                                    <th>SN</th>
                                                    <th>Prov.Reg.Id</th>
                                                    <th>Applicant Full Name</th>
                                                    <th>Email Id</th>
                                                    <th>Contact Number</th>
                                                    <th>Registration Date</th>
                                                    <th>Attempt</th>
                                                    <th>Status</th>
                                                    <th>Action</th>
                                                </tr>
                                            </thead>
                                            <tbody>
                                                {organisationdataList?.data?.length > 0 ? (
                                                    organisationdataList?.data?.map((data, index) => {
                                                        return (
                                                            <tr key={data?.id}>
                                                                <td>{index + 1 + (currentPage - 1) * perPage}</td>  {/* Correct Serial Number */}
                                                                <td>{data?.provisinal_registration_id}</td>
                                                                <td>{data?.name}</td>
                                                                <td>{data?.email}</td>
                                                                <td>{data?.mobile}</td>
                                                                <td>{formatDateTime(data?.created_at)}</td>
                                                                <td>{data?.attempt_count + 1}</td>
                                                                <td style={{ color: getStatusColor(data?.status) }}>
                                                                    {data?.status && formatStatus(data?.status)}
                                                                </td>
                                                                <td>
                                                                    <div className="d-flex">
                                                                        <Button style={{ whiteSpace: 'nowrap' }} onClick={() => handleVerificationClick(data?.id)} disabled={data?.status === "pass"}>
                                                                            Verify Application
                                                                        </Button>
                                                                    </div>
                                                                </td>
                                                            </tr>
                                                        );
                                                    })
                                                ) : (
                                                    <tr>
                                                        <td colSpan="9" className="text-center">Data is not available</td>
                                                    </tr>
                                                )}
                                            </tbody>
                                        </table>
                                    </form>
                                </div>
                            </div>

                        )}

                    </div>
                </div>
                <ReactPaginate
                    nextLabel="next >"
                    onPageChange={handlePageChange}
                    pageRangeDisplayed={8}
                    marginPagesDisplayed={2}
                    pageCount={Math.ceil(organisationdataList?.total / perPage)}
                    previousLabel="< previous"
                    pageClassName="page-item mx-1 my-1"
                    pageLinkClassName="page-link"
                    previousClassName="page-item mx-1 my-1"
                    previousLinkClassName="page-link"
                    nextClassName="page-item mx-1 my-1"
                    nextLinkClassName="page-link"
                    breakLabel="..."
                    breakClassName="page-item mx-1 my-1"
                    breakLinkClassName="page-link"
                    containerClassName="pagination d-flex flex-wrap "
                    activeClassName="active"
                    renderOnZeroPageCount={null}
                    forcePage={currentPage - 1}
                />

            </div>
        </>
    );
};

export default IndividualList;

