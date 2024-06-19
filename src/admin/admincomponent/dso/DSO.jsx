import React, { useContext, useState } from "react";
import PageTitle from "../../../jsx/layouts/PageTitle";
import { Button } from "react-bootstrap";
import CreateDSO from "./CreateDSO";
import DSOListing from "./DSOListing";
import { DSOContext } from "../../../context/DSOContext";

const DSO = () => {
  const { showCreateDSO, setShowCreateModal } = useContext(DSOContext);

  return (
    <>
      <PageTitle activeMenu="DSO" motherMenu="Manage" />
      <div className="col-12">
        <div className="card">
          <div className="card-header d-flex justify-content-end">
            <div>
              <Button
                variant="primary"
                className="mx-2"
                onClick={() => setShowCreateModal(true)}
              >
                Add DSO <i className="fa fa-plus"></i>
              </Button>
              {showCreateDSO && (
                <CreateDSO
                // fetchData={fetchData}
                />
              )}
            </div>
          </div>
          <DSOListing />
        </div>
      </div>
    </>
  );
};

export default DSO;
