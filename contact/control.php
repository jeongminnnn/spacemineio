<?php
	header("content-type:text/html; charset=utf-8");
	$conn = mysqli_connect("localhost","spacemine","spacemine","spacemineio");
	
	if($conn->connect_error){
		echo $conn -> connect_errorno;
		exit;
	}
	
	$conn-> set_charset("utf8");
	
	$names = $_POST['names'];
	$email = $_POST['email'];
	$subjects = $_POST['subjects'];
	$msg = $_POST['msg'];
	$compName = $_POST['compName'];
	$compWeb = $_POST['compWeb'];
	$compCountry = $_POST['compCountry'];
	$compDesc = $_POST['compDesc'];

	if($names !=="" && $email !=="" && $subjects !=="" && $msg !=="") {
			
		$sql = "INSERT INTO contact	
		(names, email, subjects, msg, dates, compName, compWeb, compCountry, compDesc)
		VALUES
		('$names', '$email', '$subjects', '$msg', NOW(), '$compName', '$compWeb', '$compCountry', '$compDesc')";

		mysqli_query($conn, $sql);
		echo "<meta http-equiv='Refresh' content='1; url=./result.html'/>";
	}
?>